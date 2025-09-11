CREATE DATABASE  IF NOT EXISTS `sys` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `sys`;
-- MySQL dump 10.13  Distrib 8.0.38, for macos14 (arm64)
--
-- Host: localhost    Database: sys
-- ------------------------------------------------------
-- Server version	9.0.1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `products` (
  `product_id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) NOT NULL,
  `description` text,
  `price` decimal(10,2) NOT NULL,
  `quantity` int NOT NULL,
  `color` varchar(50) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `image_url` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`product_id`)
) ENGINE=InnoDB AUTO_INCREMENT=40 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `products`
--

LOCK TABLES `products` WRITE;
/*!40000 ALTER TABLE `products` DISABLE KEYS */;
INSERT INTO `products` VALUES (1,'saint denim shirts','Tops',69000.00,0,'blue','2024-10-29 02:15:06','Top1.jpg'),(2,'saint denim pants','Bottoms',54000.00,0,'blue','2024-10-29 02:15:06','Bottom1.jpg'),(3,'londen stripe shirts','Tops',53000.00,5,'blue','2024-10-29 02:15:06','Top2.jpg'),(4,'open collar knit','Tops',39000.00,5,'brown','2024-10-29 02:15:06','new4.jpg'),(5,'cotton wide pants','Bottoms',49000.00,4,'brown','2024-10-29 02:15:06','Bottom3.jpg'),(6,'angora cable knit','Tops',54000.00,5,'gray','2024-10-29 02:15:06','Top4.jpg'),(7,'cash golji knit','Tops',34000.00,0,'black','2024-10-29 02:15:06','best1.jpg'),(8,'lapel two button jacket','Outer',124000.00,3,'gray','2024-10-29 02:15:06','outer2.jpg'),(9,'lcross line wide denim pants','Bottoms',49000.00,5,'skyblue','2024-10-29 02:15:06','best3.jpg'),(10,'werstone denim shirts','Tops',62000.00,4,'blue','2024-10-29 02:15:06','best4.jpg'),(11,'padding blueson','Outer',59000.00,5,'black','2024-10-29 02:15:06','best5.jpg'),(12,'robe wool long coat','Outer',132000.00,5,'black','2024-10-29 02:15:06','best6.jpg'),(13,'duffle long coat','Outer',129000.00,5,'black','2024-10-29 02:15:06','best7.jpg'),(14,'deep blue dat denim pants','Bottoms',54000.00,4,'blue','2024-10-29 02:15:06','best8.jpg'),(15,'ros cross bag','Acc',29000.00,5,'brown','2024-10-29 02:15:06','best9.jpg'),(16,'enter lapel suede jacket','Outer',86000.00,1,'brown','2024-10-29 02:15:06','outer1.jpg'),(17,'chic leather jacket','Outer',89000.00,5,'black','2024-10-29 02:15:06','outer3.jpg'),(18,'brim check balzer','Outer',99000.00,5,'black','2024-10-29 02:15:06','outer4.jpg'),(19,'pocket wool knit zip up','Outer',65000.00,5,'gray','2024-10-29 02:15:06','outer5.jpg'),(20,'seasen cardigan','Outer',56000.00,5,'gray','2024-10-29 02:15:06','outer6.jpg'),(21,'hooka stripe knit','Tops',54000.00,5,'brown','2024-10-29 02:15:06','Top3.jpg'),(22,'sporty sweatshirts','Tops',29000.00,5,'black','2024-10-29 02:15:06','Top5.jpg'),(23,'half zip up knit','Tops',45000.00,5,'gray','2024-10-29 02:15:06','Top6.jpg'),(24,'middle blue cat denim pants','Bottoms',59000.00,3,'blue','2024-10-29 02:15:06','Bottom2.jpg'),(25,'two tuck wide slacks','Bottoms',45000.00,5,'brown','2024-10-29 02:15:06','Bottom4.jpg'),(26,'three pin tuck wide pants','Bottoms',46000.00,5,'white','2024-10-29 02:15:06','Bottom5.jpg'),(27,'long wide cotton pants','Bottoms',45000.00,4,'brown','2024-10-29 02:15:06','Bottom6.jpg'),(28,'cross ring','Acc',15000.00,1,'silver','2024-10-29 02:15:06','Acc1.jpg'),(29,'well ring','Acc',19000.00,4,'silver','2024-10-29 02:15:06','Acc2.jpg'),(30,'simple tie','Acc',17000.00,5,'black','2024-10-29 02:15:06','Acc3.jpg'),(31,'simple necklace','Acc',15000.00,5,'silver','2024-10-29 02:15:06','Acc4.jpg'),(32,'bold ring','Acc',16000.00,5,'silver','2024-10-29 02:15:06','Acc5.webp'),(33,'sqare slim leather belt','Acc',27000.00,6,'black, brown','2024-10-29 02:15:06','Acc6.jpg'),(34,'basic oxford shoes','Shoes',65000.00,5,'black','2024-10-29 02:15:06','Shoes1.jpg'),(35,'well send boots','Shoes',67000.00,5,'brown','2024-10-29 02:15:06','Shoes2.jpg'),(36,'daily derby shoes','Shoes',62000.00,5,'black','2024-10-29 02:15:06','Shoes3.jpg'),(37,'lmel shoes','Shoes',129000.00,5,'black','2024-10-29 02:15:06','Shoes4.jpg'),(38,'minimal chic shoes','Shoes',109000.00,4,'white','2024-10-29 02:15:06','Shoes5.jpg'),(39,'minimal basic high boots','Shoes',69000.00,5,'black','2024-10-29 02:15:06','Shoes6.jpg');
/*!40000 ALTER TABLE `products` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2024-12-11 16:04:35
