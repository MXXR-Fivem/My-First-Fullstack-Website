-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Hôte : db:3306
-- Généré le : dim. 02 nov. 2025 à 21:37
-- Version du serveur : 8.0.44
-- Version de PHP : 8.3.26

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `duocv`
--

-- --------------------------------------------------------

--
-- Structure de la table `educations`
--

CREATE TABLE `educations` (
  `id` int UNSIGNED NOT NULL,
  `user_id` int NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` varchar(255) NOT NULL,
  `color` varchar(20) NOT NULL,
  `startdate` date NOT NULL,
  `enddate` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Déchargement des données de la table `educations`
--

INSERT INTO `educations` (`id`, `user_id`, `name`, `description`, `color`, `startdate`, `enddate`) VALUES
(10, 1, 'lycee', 'Baccalauréat général mention très bien.', '#10b981', '2022-09-01', '2025-07-04'),
(13, 2, 'lycee', 'Baccalauréat général mention bien', '#e1ff00', '2025-10-08', '2025-10-31');

-- --------------------------------------------------------

--
-- Structure de la table `experiences`
--

CREATE TABLE `experiences` (
  `id` int UNSIGNED NOT NULL,
  `user_id` int NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` varchar(255) NOT NULL,
  `color` varchar(20) NOT NULL,
  `startdate` date NOT NULL,
  `enddate` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Déchargement des données de la table `experiences`
--

INSERT INTO `experiences` (`id`, `user_id`, `name`, `description`, `color`, `startdate`, `enddate`) VALUES
(17, 1, 'Freelance developer', 'I am freelence developer since 2020, I have my own store.', '#3b82f6', '2020-01-01', '2025-11-02'),
(21, 2, 'Pisteur', 'Pisteur in \"Les deux alpes\"', '#66005e', '2018-12-02', '2024-04-25'),
(22, 2, 'Barman', 'Manager in a restaurant.', '#4dff00', '2025-10-08', '2025-10-29');

-- --------------------------------------------------------

--
-- Structure de la table `projects`
--

CREATE TABLE `projects` (
  `id` int UNSIGNED NOT NULL,
  `user_id` int NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` varchar(255) NOT NULL,
  `icon` int NOT NULL DEFAULT '1',
  `color` varchar(15) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL DEFAULT 'blue',
  `link` varchar(255) NOT NULL,
  `startdate` date NOT NULL,
  `enddate` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Déchargement des données de la table `projects`
--

INSERT INTO `projects` (`id`, `user_id`, `title`, `description`, `icon`, `color`, `link`, `startdate`, `enddate`) VALUES
(12, 1, 'Fivem script store', 'Since 5 years, I have my own FiveM store to sell Lua scripts.<br/>There are 450+ customers and 1600+ sells.', 1, '#ffae00', 'https://mxxr.tebex.io', '2020-01-01', '2025-11-02'),
(16, 2, 'Dev algorithm discord', 'My own business', 2, '#fbff00', 'https://zerlkzlb', '2005-10-08', '2025-10-31'),
(17, 2, 'test', 'test', 1, '#00fffb', 'rtrnt', '1992-05-26', '2005-02-28');

-- --------------------------------------------------------

--
-- Structure de la table `skills`
--

CREATE TABLE `skills` (
  `id` int UNSIGNED NOT NULL,
  `user_id` int NOT NULL,
  `name` varchar(255) NOT NULL,
  `category` varchar(20) DEFAULT NULL,
  `level` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Déchargement des données de la table `skills`
--

INSERT INTO `skills` (`id`, `user_id`, `name`, `category`, `level`) VALUES
(28, 1, 'Lua', 'Technical skills', 80),
(29, 1, 'Photoshop', 'Creative skills', 51),
(30, 1, 'Communication', 'Soft skills', 92),
(31, 1, 'Python', 'Technical skills', 70),
(32, 1, 'Web (HTML/CSS/JS)', 'Technical skills', 65),
(33, 1, 'Première pro', 'Creative skills', 55),
(34, 1, 'Figma', 'Creative skills', 62),
(35, 1, 'Team working', 'Soft skills', 92),
(36, 1, 'Problem solving', 'Soft skills', 89),
(41, 2, 'Python', 'Technical skills', 70),
(42, 2, 'Canva', 'Creative skills', 85),
(43, 2, 'Team work', 'Soft skills', 98);

-- --------------------------------------------------------

--
-- Structure de la table `users`
--

CREATE TABLE `users` (
  `id` int UNSIGNED NOT NULL,
  `lastname` varchar(255) NOT NULL,
  `firstname` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `phone` varchar(255) NOT NULL,
  `picture` varchar(255) NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` varchar(255) NOT NULL,
  `location` varchar(255) NOT NULL,
  `emailToken` varchar(20) NOT NULL,
  `socialFirstLink` varchar(255) NOT NULL,
  `socialSecondLink` varchar(255) NOT NULL,
  `aboutMeDesc` varchar(255) NOT NULL,
  `majorProjects` varchar(3) NOT NULL,
  `yearsExperience` varchar(3) NOT NULL,
  `customerSatisfaction` varchar(3) NOT NULL,
  `canOfRedbull` varchar(3) NOT NULL,
  `boxColor1` varchar(20) NOT NULL,
  `boxColor2` varchar(20) NOT NULL,
  `boxColor3` varchar(20) NOT NULL,
  `boxColor4` varchar(20) NOT NULL,
  `navBarColor` varchar(20) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Déchargement des données de la table `users`
--

INSERT INTO `users` (`id`, `lastname`, `firstname`, `email`, `phone`, `picture`, `title`, `description`, `location`, `emailToken`, `socialFirstLink`, `socialSecondLink`, `aboutMeDesc`, `majorProjects`, `yearsExperience`, `customerSatisfaction`, `canOfRedbull`, `boxColor1`, `boxColor2`, `boxColor3`, `boxColor4`, `navBarColor`) VALUES
(1, 'Busiris', 'Theo', 'contact@busiristheo.com', 'LinkedIn & Mail', 'https://cdn.discordapp.com/attachments/813186703488581662/1434294261481865267/image.png?ex=6907ce1f&is=69067c9f&hm=86185ac70a92cc2b6e7e7a62b072ab473a89b7f904c5966bc8518a5e5932c487&', 'First-Years student at Epitech', 'Bringing passion, news, professionalism to every project.', 'Paris, France', 'mrboaeoq', 'https://github.com/MXXR-Fivem', 'https://linkedin.com/in/theobusiris', 'I have been passionate about computers and development since I was 11 years old, and I have always had this curiosity for new technologies.<br /><br />Even today I challenge myself on new projects in order to acquire new skills.', '2', '3', '94', '∞', '#0f172a', '#f59e0b', '#3b82f6', '#10b981', '#0f172a'),
(2, 'Slack', 'Simon', 'simonjspslack@gmail.com', '0658465198', 'https://cdn.discordapp.com/attachments/1419617698861547597/1433482163923456135/photo2.png?ex=6908ce4c&is=69077ccc&hm=11dd04044d627b7bf735fe4b71fd5bb85f5285c99601c1a0348b16865fc176b1&', 'First-Years student at Epitech', 'Bringing passion, news, professionalism to every project!!!', 'Paris, France', 'mrboaeoq', 'https://github.com/MXXR-Fivem', 'https://linkedin.com/in/theobusiris', 'I have been passionate about computers and development since I was 11 years old, and I have always had this curiosity for new technologies.<br /><br />Even today I challenge myself on new projects in order to acquire new skills.', '1', '4', '92', '∞', '#ff0000', '#fe208b', '#9fc3fe', '#00ffaa', '#0f172a');

--
-- Index pour les tables déchargées
--

--
-- Index pour la table `educations`
--
ALTER TABLE `educations`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `experiences`
--
ALTER TABLE `experiences`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `projects`
--
ALTER TABLE `projects`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `skills`
--
ALTER TABLE `skills`
  ADD PRIMARY KEY (`id`);

--
-- Index pour la table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT pour les tables déchargées
--

--
-- AUTO_INCREMENT pour la table `educations`
--
ALTER TABLE `educations`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=14;

--
-- AUTO_INCREMENT pour la table `experiences`
--
ALTER TABLE `experiences`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT pour la table `projects`
--
ALTER TABLE `projects`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- AUTO_INCREMENT pour la table `skills`
--
ALTER TABLE `skills`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=44;

--
-- AUTO_INCREMENT pour la table `users`
--
ALTER TABLE `users`
  MODIFY `id` int UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;