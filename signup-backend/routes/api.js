const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const qs = require('qs');

// JWT 인증 미들웨어
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token == null) return res.sendStatus(401);

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
}

// 회원가입 요청 처리
router.post('/signup', (req, res) => {
    const { email, password, ID, name, phoneNumber } = req.body;

    // 간단한 유효성 검사
    if (!email || !password || !ID || !name || !phoneNumber) {
        return res.status(400).json({ message: '모든 정보를 입력해주세요.' });
    }

    // 아이디 중복 검사
    pool.query(
        'SELECT * FROM users WHERE ID = ?',
        [ID],
        (err, results) => {
            if (err) {
                console.error('DB 조회 실패', err);
                return res.status(500).json({ message: '회원가입 중 오류가 발생했습니다.' });
            }

            // 중복된 아이디가 존재할 경우
            if (results.length > 0) {
                return res.status(409).json({ message: '이미 사용 중인 아이디입니다.' });
            }

            // DB에 사용자 정보를 저장하는 쿼리
            pool.query(
                'INSERT INTO users (ID, password, email, name, phoneNumber) VALUES (?, ?, ?, ?, ?)',
                [ID, password, email, name, phoneNumber],
                (err, results) => {
                    if (err) {
                        console.error('DB 저장 실패', err);
                        return res.status(500).json({ message: '회원가입 중 오류가 발생했습니다.' });
                    }
                    // 회원가입 성공
                    res.status(201).json({ message: '회원가입 성공!' });
                }
            );
        }
    );
});

// 로그인 요청 처리
router.post('/login', (req, res) => {
    const { ID, password } = req.body;

    // 간단한 유효성 검사
    if (!ID || !password) {
        return res.status(400).json({ message: '아이디와 비밀번호를 입력해주세요.' });
    }

    // DB에서 해당 아이디의 사용자 정보를 조회하는 쿼리
    pool.query(
        'SELECT * FROM users WHERE ID = ? AND password = ?',
        [ID, password],
        (err, results) => {
            if (err) {
                console.error('DB 조회 실패', err);
                return res.status(500).json({ message: '로그인 중 오류가 발생했습니다.' });
            }

            // 사용자 정보가 없으면 로그인 실패
            if (results.length === 0) {
                return res.status(401).json({ message: '잘못된 아이디 또는 비밀번호입니다.' });
            }

            // 로그인 성공 시 JWT 발급
            const user = results[0];  // 첫 번째 사용자 정보
            const token = jwt.sign(
                { 
                  id: user.user_id,
                  name: user.name 
                },
                process.env.JWT_SECRET,
                { expiresIn: '1h' }
              );

            res.status(200).json({ 
    message: '로그인 성공!', 
    token,
    userId: user.user_id  // userId도 함께 반환
  });  // 발급된 토큰 반환
        }
    );
});

router.get('/verify-token', authenticateToken, (req, res) => {
    res.json({ userId: req.user.id });
});

// 아이디 중복 확인 요청 처리
router.post('/signup/check-id', (req, res) => {
    const { ID } = req.body;

    // 간단한 유효성 검사
    if (!ID) {
        return res.status(400).json({ message: '아이디를 입력해주세요.' });
    }

    // DB에서 아이디 중복 확인 쿼리
    pool.query(
        'SELECT * FROM users WHERE ID = ?',
        [ID],
        (err, results) => {
            if (err) {
                console.error('DB 조회 실패', err);
                return res.status(500).json({ message: '아이디 중복 확인 중 오류가 발생했습니다.' });
            }

            // 아이디가 이미 존재하는 경우
            if (results.length > 0) {
                return res.status(409).json({ message: '이미 사용 중인 아이디입니다.' });
            }

            // 아이디가 사용 가능
            res.status(200).json({ message: '사용 가능한 아이디입니다.' });
        }
    );
});

// 상품 목록 요청 처리
router.get('/products', (req, res) => {
    // DB에서 상품 목록을 가져오는 쿼리
    pool.query('SELECT * FROM products', (err, results) => {
        if (err) {
            console.error('DB 조회 실패', err);
            return res.status(500).json({ message: '상품 목록 조회 중 오류가 발생했습니다.' });
        }

        // 상품 목록 반환
        res.status(200).json(results);
    });
});

// 특정 상품 요청 처리
router.get('/products/:id', (req, res) => {
    const productId = req.params.id;

    // DB에서 특정 상품의 세부정보를 가져오는 쿼리
    pool.query('SELECT * FROM products WHERE product_id = ?', [productId], (err, results) => {
        if (err) {
            console.error('DB 조회 실패', err);
            return res.status(500).json({ message: '상품 조회 중 오류가 발생했습니다.' });
        }

        // 상품이 없으면 404 반환
        if (results.length === 0) {
            return res.status(404).json({ message: '상품을 찾을 수 없습니다.' });
        }

        // 상품 세부정보 반환
        res.status(200).json(results[0]);
    });
});

// 장바구니 상품 추가
router.post('/cart', authenticateToken, (req, res) => {
    const { userId, productId, quantity, color } = req.body;
    
    console.log('Received cart add request:', { userId, productId, quantity, color }); // 디버깅용 로그

    // 필수 값 체크
    if (!userId || !productId) {
        return res.status(400).json({ 
            message: '필수 정보를 입력해주세요.',
            received: { userId, productId, quantity, color }
        });
    }

    // 기본값 설정
    const finalQuantity = quantity || 1;

    // 장바구니에 추가
    pool.query(
        'INSERT INTO cart (user_id, product_id, quantity, selected_color) VALUES (?, ?, ?, ?)',
        [userId, productId, finalQuantity, color || null],
        (err, results) => {
            if (err) {
                console.error('DB 오류:', err);
                return res.status(500).json({ 
                    message: '장바구니 추가 중 오류가 발생했습니다.', 
                    error: err.message 
                });
            }
            
            // 추가된 아이템의 정보를 반환
            res.status(201).json({ 
                message: '장바구니에 추가되었습니다.',
                cartId: results.insertId
            });
        }
    );
});

// 장바구니 조회
// api.js
router.get('/cart/:userId', authenticateToken, (req, res) => {
    const { userId } = req.params;

    pool.query(
        `SELECT 
            cart.cart_id,
            cart.product_id,
            products.name AS product_name,
            products.price,
            products.image_url,
            cart.quantity,
            cart.selected_color
         FROM cart 
         INNER JOIN products ON cart.product_id = products.product_id 
         WHERE cart.user_id = ?`,
        [userId],
        (err, results) => {
            if (err) {
                console.error('DB 오류:', err);
                return res.status(500).json({ message: '장바구니 조회 중 오류가 발생했습니다.', error: err.message });
            }
            res.status(200).json({ 
                cartItems: results, 
                cartItemCount: results.length // 상품 개수를 별도로 계산해 반환
            });
        }
    );
});

// 장바구니 상품 수량 수정
router.put('/cart/:cartId', authenticateToken, (req, res) => {
    const { cartId } = req.params;
    const { quantity } = req.body;

    if (!quantity) {
        return res.status(400).json({ message: '수량을 입력해주세요.' });
    }

    pool.query(
        'UPDATE cart SET quantity = ? WHERE cart_id = ?',
        [quantity, cartId],
        (err) => {
            if (err) {
                console.error('DB 오류:', err);
                return res.status(500).json({ message: '수량 수정 중 오류가 발생했습니다.', error: err.message });
            }
            res.status(200).json({ message: '수량이 수정되었습니다.' });
        }
    );
});

// 장바구니 상품 삭제
router.delete('/cart/:cartId', authenticateToken, (req, res) => {
    const { cartId } = req.params;

    pool.query('DELETE FROM cart WHERE cart_id = ?', [cartId], (err) => {
        if (err) {
            console.error('DB 오류:', err);
            return res.status(500).json({ message: '상품 삭제 중 오류가 발생했습니다.', error: err.message });
        }
        res.status(200).json({ message: '장바구니에서 삭제되었습니다.' });
    });
});

// 장바구니 전체 업데이트
router.post('/cart/:userId/update', authenticateToken, async (req, res) => {
    const { userId } = req.params;
    const { cartItems } = req.body;

    try {
        // 기존 장바구니 항목 삭제
        await pool.query('DELETE FROM cart WHERE user_id = ?', [userId]);

        // 새로운 장바구니 항목 추가
        if (cartItems && cartItems.length > 0) {
            const values = cartItems.map(item => [
                userId,
                item.product_id,
                item.quantity,
                item.selected_color
            ]);

            await pool.query(
                'INSERT INTO cart (user_id, product_id, quantity, selected_color) VALUES ?',
                [values]
            );
        }

        res.status(200).json({ message: '장바구니가 업데이트되었습니다.' });
    } catch (error) {
        console.error('장바구니 업데이트 중 오류:', error);
        res.status(500).json({ message: '장바구니 업데이트 중 오류가 발생했습니다.' });
    }
});

router.put('/products/:productId/stock', authenticateToken, async (req, res) => {
    const { productId } = req.params;
    const { quantity } = req.body;
    
    try {
        // 현재 재고 조회
        const [rows] = await pool.promise().query(
            'SELECT quantity FROM products WHERE product_id = ?',
            [productId]
        );

        if (rows.length === 0) {
            return res.status(404).json({ error: '상품을 찾을 수 없습니다.' });
        }
        
        // 새로운 재고 수량 계산 (현재 재고 - 구매 수량)
        const newQuantity = rows[0].quantity - quantity;
        
        // 재고가 음수가 되지 않도록 체크
        if (newQuantity < 0) {
            return res.status(400).json({ error: '재고가 부족합니다.' });
        }
        
        // 재고 업데이트
        await pool.promise().query(
            'UPDATE products SET quantity = ? WHERE product_id = ?',
            [newQuantity, productId]
        );
        
        res.json({ 
            success: true,
            message: '재고가 업데이트되었습니다.',
            newQuantity 
        });
    } catch (error) {
        console.error('재고 업데이트 오류:', error);
        res.status(500).json({ error: '재고 업데이트 실패' });
    }
});

// 사용자 정보 조회
router.get('/user', authenticateToken, (req, res) => {
    const userId = req.user.id;
    
    pool.query(
        'SELECT * FROM users WHERE user_id = ?',
        [userId],
        (err, results) => {
            if (err) {
                return res.status(500).json({ message: '사용자 정보 조회 실패' });
            }
            if (results.length === 0) {
                return res.status(404).json({ message: '사용자를 찾을 수 없습니다' });
            }
            res.json({
                name: results[0].name,
                grade: '일반회원',
                points: 2000,
                coupons: 0
            });
        }
    );
});

// api.js
const axios = require('axios');

router.post('/payment/kakaopay', async (req, res) => {
    try {
        const { totalAmount, orderItems } = req.body;

        const response = await axios({
            method: 'POST',
            url: 'https://kapi.kakao.com/v1/payment/ready',
            headers: {
                'Authorization': `KakaoAK ${process.env.KAKAO_ADMIN_KEY}`,
                'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8'
            },
            data: qs.stringify({
                cid: 'TC0ONETIME',
                partner_order_id: 'partner_order_id',
                partner_user_id: 'partner_user_id',
                item_name: 'Market 상품 구매',
                quantity: 1,
                total_amount: totalAmount,
                tax_free_amount: 0,
                approval_url: 'http://localhost:3000/payment/success',
                cancel_url: 'http://localhost:3000/payment/cancel',
                fail_url: 'http://localhost:3000/payment/fail'
            })
        });

        res.json(response.data);
    } catch (error) {
        console.error('카카오페이 결제 요청 실패:', error);
        res.status(500).json({ 
            error: '결제 요청 실패',
            details: error.response?.data || error.message 
        });
    }
});
module.exports = router;