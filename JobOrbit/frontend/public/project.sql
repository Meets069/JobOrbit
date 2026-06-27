-- phpMyAdmin SQL Dump
-- version 4.6.5.2
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Oct 18, 2024 at 04:42 PM
-- Server version: 10.1.21-MariaDB
-- PHP Version: 5.6.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `project`
--

-- --------------------------------------------------------

--
-- Table structure for table `faculty`
--

CREATE TABLE `faculty` (
  `facId` int(11) NOT NULL,
  `facname` varchar(10) NOT NULL,
  `fac_J_Date` varchar(10) NOT NULL,
  `fac_Salary` varchar(10) NOT NULL,
  `facDep` varchar(10) NOT NULL,
  `facQualification` varchar(20) NOT NULL,
  `facphoneno` varchar(10) NOT NULL,
  `facemail` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=latin1;

--
-- Dumping data for table `faculty`
--

INSERT INTO `faculty` (`facId`, `facname`, `fac_J_Date`, `fac_Salary`, `facDep`, `facQualification`, `facphoneno`, `facemail`) VALUES
(1, 'disha shah', '23-09-78', '37777', 'it', '', '', ''),
(2, 'kavi', '28/09/2004', '70000', 'eng', '', '', ''),
(3, 'disha shah', '23-09-78', '37777', 'eng', '', '', ''),
(4, 'gg', '4/8/9', '44444', 'civil', 'civil', '123455667', 'gg@gmail.com');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `faculty`
--
ALTER TABLE `faculty`
  ADD PRIMARY KEY (`facId`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `faculty`
--
ALTER TABLE `faculty`
  MODIFY `facId` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
