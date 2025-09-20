// creating questions

const premierLeagueQuestions = [
    new Question("Which player scored the fasetest hat-trick in the Premier League?", ["Erling Haaland", "Bukayo Saks", "Sadio Mane", "Mohamed Salah"], "Sadio Mane"),
    new Question("Which player, with 653 games, has made the most Premier League appearances", ["Gareth Barry", "Tosin Adarabioyo", "Amine Adli", "Zach Abbott"], "Gareth Barry"),
    new Question("How many clubs competed in the inaugural Premier League season", [25, 20, 10, 22], 22),
    new Question("With 202 clean sheets, whicht goalkeeper has the best record in the Premier League?", ["David Raya", "Matz Sels", "Peter Cech", "Roberto Clemente"], "Peter Cech"),
    new Question("When was the inaugural Premier League season?", [1981, 1992, 1985, 1990], 1992),
    new Question("With 260 goals, who is the Premier League's all-time top scorer?", ["Dominik Szoboszlai", "Nayef Aguerd", "Alan Shearer", "Ola Aina"], "Alan Shearer"),
    new Question("Which team won the first Premier League title?", ["Manchester United", "Real Madrid", "Barcelona", "Paris Saint-Germain"], "Manchester United"),
    new Question("What year was Premier League founded?", [1992, 1990, 1978, 1985], 1992),
    new Question("What was the highest-scoring match in Premier League history?", ["5-11", "5-0", "9-0", "2-10"], "9-0"),
    new Question("Who holds the record for most Premier League assists?", ["Alex Ferguson", "Ryan Giggs", "Andy Cole", "Alan Shearer"], "Ryan Giggs"),
    new Question("Who has won the most Premier League titles", ["Manchester City", "Liverpool", "Arsenal", "Manchester United"], "Manchester United"),
    new Question("Who won the Premier League in 1994", ["Blackburn Rovers", "Crystal Palace", "Barcelona", "Chelsea"], "Blackburn Rovers"),
    new Question("Who won the Premier League in 1997", ["Hove Albion", "Brentford", "Arsenal", "Brighton"], "Arsenal"),
    new Question("Who won the Premier League in 2005", ["Dortmund", "Chelsea", "Sri Lanka", "Bayern Munchen"], "Chelsea"),
    new Question("Who won the Premier League in 2015", ["Real Madrid", "Manchester United", "Liverpool", "Leicester City"], "Leicester City"),
    new Question("Who holds the record for most goals scored in a single Premier League season?", ["Andy Cole", "Alan Shearer", "Sam Allardyce", "Sir Alex Ferguson"], "Alan Shearer"),
    new Question("Who holds the record for most Premier League red cards?", ["Kai Havertz", "Bruno Fernandes", "Patrick Vieira", "Daniel Adu-Adjei"], "Patrick Vieira"),
    new Question("Who holds the record for most Premier League own goals?", ["Richard Dunne", "Omar Marmoush", "Nayef Aguerd", "Antony"], "Richard Dunne"),
    new Question("Who holds the record for most Premier League penalties scored?", ["Simon Adingra", "Zach Abbott", "Amine Adli", "Alan Shearer"], "Alan Shearer"),
    new Question("What is the nickname of Newcastle United?", ["The Magpies", "The Citizens", "The Red", "The Stricks"], "The Magpies"),
    new Question("What is the nickname of Crystal Palace?", ["The Toffees", "The Piggle", "The Eagles", "The fires"], "The Eagles"),
    new Question("What is the nickname of Manchester United?", ["The Hammers", "The Red Devils", "The Foxes", "The red"], "The Red Devils"),
    new Question("What is the nickname of Chelsea?", ["The fires", "The Seagulls", "The Clarets", "The Blues"], "The Blues"),
    new Question("What is the nickname of Liverpool?", ["The Wolves", "The Magpies", "The Gunners", "The Reds"], "The Reds")
]

const WorldCupQuestions = [ 
    new Question("There have been two World Cup trophies. What was the name of the first?", ["Euro Cup Trophy", "Jules Rimet Trophy", "FIFA Club World Cup Trophy", "F a Cup Trophy"], "Jules Rimet Trophy"),
    new Question("Which country won the first ever World Cup in 1930?", ["Brazil", "Spain", "France", "Uruguay"], "Uruguay"),
    new Question("Which country has won the most World Cup?", ["Mexico", "France", "Uruguay", "Brazil"], "Brazil"),
    new Question("Two English players have won the World Cup Boot. Who are they?", ["Deniz Gul & Borges", "Gary Lineker & Harry Kane", "Thalys & Vitor Roque", "Achraf Bencharki & Wessam Abou Ali"], "Gary Lineker & Harry Kane"),
    new Question("In which World Cup did Diego Maradona score his infamous 'Hand of God' goal", ["France", "Brazil", "Uruguay", "Mexico"], "Mexico"),
    new Question("Which country has appeared in three World Cup finals, but never won the competition?", ["Netherlands", "Argentina", "Spain", "England"], "Netherlands"),
    new Question("The 2026 World Cup will be hosted across three different countries. Can you name them?", ["Japan, Uruguay & Russia", "Brazil, Switzerland & Sweden", "United States, Canada & Mexico", "Argentina, Qatar & Mexico"], "United States, Canada & Mexico"),
    new Question("Three people have won the World Cup as a player and as a coach. Mario Zagallo, Didier Deschamps and... can you name the third?", ["David Baddiel", "Franz Beckenbauer", "Stefan Schwarz", "Tim Wiese"], "Franz Beckenbauer"),
    new Question("Rangers tried to sign which superstar after Alex McLeish was alerted to his ability through popular video game Football Manager?", ["Cristiano Ronaldo", "Neymar", "Pierluigi Collina", "Lionel Messi"], "Lionel Messi"),
    new Question("Who won the 2018 FIFA World Cup?", ["Germany", "France", "Brazil", "Mexico"], "France"),
    new Question("How often is the World Cup held?", ["Every 4 years", "Every 2 years", "Every 8 years", "Every 6 years"], "Every 4 years"),
    new Question("Which 2 years did the scheduled tournaments not go ahead duue to WWII?", ["1940 & 1942", "1954 & 1956", "1942 & 1946", "1948 & 1950"], "1942 & 1946"),
    new Question("Which nation hosted the 1994 FIFA World Cup?", ["Canada", "Argentina", "Qatar", "United States"], "United States"),
    new Question("Who scored for England in the 1966 finals against West Germany?", ["Martin Peters & Geoff Hurst", "Robbie Williams & Geoff Hurst", "Alberto Suppici & Harry Kane", "Alberto Suppici & Robbie Williams"], "Martin Peters & Geoff Hurst"),
    new Question("How many times have North Korea qualified for the tournament?", ["3 times", "4 times", "2 times", "1 time"], "2 timaes"),
    new Question("In what year did Spain win their first World Cup?", [2014, 2010, 2006, 2018], 2010),
    new Question("What is the USA's highest finishing position at a World Cup?", ["2nd", "3rd", "1st", "4th"], "3rd"),
    new Question("Who is the all-time leader World Cup goalscorer?", ["Miroslav Klose", "Robbie Williams", "Martin Peters", "Geoff Hurst"], "Miroslav Klose"),
    new Question("Which nation is the only one to participate in every tournament?", ["United States", "England", "Brazil", "Argentina"], "Brazil"),
    new Question("Which host nation is the only one to get knocked out during the group stages?", ["Morocco", "South Africa", "Saudi Arabia", "Portugal"], "South Africa"),
    new Question("What animal was the official mascot for the 1998 World Cup in France?", ["An fuleco", "A zabivaka", "A cockerel", "A willie"], "A cockerel"),
    new Question("Which African footballer is the oldest person ever to score in a World Cup?", ["Asamoah Gyan", "Roger Milla", "Essam EI Hadary", "Jay-Jay Okocha"], "Roger Milla"),
    new Question("Who was the manager of the German national team when they won in 2014?", ["Alex Ferguson", "Bill Shankly", "Ottmar Hitzfeld", "Joachim Low"], "Joachim Low"),
    new Question("What musical instrument was banned by FIFA after the 2010 World Cup?", ["Caxirola", "Piccolo", "Aerophone", "Vuvuzela"], "Vuvuzela"),
    new Question("What was the final score in the 2014 final between Germany and Argentina?", ["0 - 1", "1 - 1", "1 - 0", "0 - 0"], "1 - 0"),
    new Question("How many times have Italy won the World Cup so far?", [4, 3, 2, 1], 4),
    new Question("Which British pop star performed at the opening ceremony of the 2018 tournament?", ["Robbie Williams", "Freddie Mercury", "Rod Stewart", "Leona Lewis"], "Robbie Williams"),
    new Question("Who was the youngest manager to win the World Cup?", ["Sebastian HoeneB", "Alberto Suppici", "Thiago Motta", "Ruben Amorim"], "Alberto Suppici"),
    new Question("Which nation has only ever played a single World Cup game?", ["San Marino", "Gibraltar", "Tonga", "Indonesia"], "Indonesia"),
    new Question("A World Cup winning team has never been managed by someone of a different nationality. True or False?", ["True", "False", "All", "None"], "True"),
    new Question("Who was the only England player to convert a penalty shootout against Portugal in 2006?", ["Reece James", "Noni Madueke", "Owen Hargreaves", "Morgan Rogers"], "Owen Hargreaves"),
    new Question("Who performed the 'save of the contry' against Pele in 1970?", ["Ousmane Dembele", "Alisson Becker", "Gordon Banks", "Aitana Bonmati"], "Gordon Banks"),
    new Question("Which 2 countries made their World Cup debuts in 2018?", ["Hong Kong & Morocco", "Iceland & Panama", "Cameroon & Italy", "France & Russia"], "Iceland & Panama"),
    new Question("Which country had its World Cup debut in 2022?", ["Qatar", "Taiwan", "Mexico", "Vietnam"], "Qatar"),
    new Question("What colour was the ball used in the 1966 final?", ["Classic Black", "Brown Leather", "Bright Orange", "Light White"], "Bright Orange"),
    new Question("In what year was the World Cup first broadcast on TV?", [1959, 1962, 1965, 1954], 1954),
    new Question("Who was the top scorer in the 2002 FIFA World Cup?", ["Pierluigi Collina", "Neymar", "Cristiano Ronaldo", "Lionel Messi"], "Cristiano Ronaldo"),
    new Question("Which host nation had an orange as their tournament mascot?", ["Spain", "Netherlands", "Thailand", "Philippines"], "Spain"),
    new Question("Who won the Best Young Player Award in 2018?", ["Jadon Sancho", "Kylian Mbappe", "Eduardo Camavinga", "Bukayo Saka"], "Kylian Mbappe"),
    new Question("Which player scored a record 13 goals in a single tournament?", ["Just Miroslav Klose", "Cristiano Ronaldo & Miroslav Klose", "Gerd Muller & Lionel Messi", "Just Fontaine"], "Just Fontaine"),
    new Question("Before Qatar 2022, how many nations have won the FIFA World Cup?", [5, 8, 4, 10], 8),
    new Question("Which nation was the first Asian country to reach the World Cup semi-finals?", ["Armenia", "Jordan", "South Korea", "China"], "South Korea"),
    new Question("In what year was the first FIFA Women's World Cup?", [1991, 1990, 1992, 1989], 1991),
    new Question("Which nation is the only one to top the FIFA World Rankings without ever winning a World Cup?", ["Belgium", "Argentina", "Spain", "France"], "Belgium"),
    new Question("The 1966 final was played at which football stadium?", ["Lusail Stadium", "Wembley Stadium", "MetLife Stadium", "Estadio Azteca Stadium"], "Wembley Stadium")
]

const AfricaQuestions = [
    new Question("What is the full meaning of AFCON?", ["African Nation's Cup", "Africa Cup of Nation", "African Cup of Nation", "Africa Nation's Cup"], "African Cup of Nation"),
    new Question("Which African nation has gone the furthest at the World Cup?", ["Cameroon", "Morocco", "Egypt", "Nigeria"], "Morocco"),
    new Question("Who is the all-time leading scorer in the Africa Cup of Nations?", ["Mohamed Salah", "Roger Milla", "Rigobert Song", "Samuel Eto'o"], "Samuel Eto'o"),
    new Question("Which five African teams qualified for the 2018 FIFA World Cup?", ["Egypt, Morocco, Nigeria, Senegal & Tunisia", "Cameroon, Morocco, South Africa, Cote d'lvoire & Ghana", "Guinea-Bissau, Liberia, Madagascar, Mali & Niger", "Rwanda, Senegal, Uganda, Zambia & Togo"], "Egypt, Morocco, Nigeria, Senegal & Tunisia"),
    new Question("Which team is the record 11-time African club champion?", ["Senegal", "Morocco", "Cameroon", "Egypt"], "Egypt"),
    new Question("Which nation became the first from Africa to reach a World Cup?", ["Cameroon", "Senegal", "Egypt", "Morocco"], "Egypt"),
    new Question("Which is the African team with the most appearances in the FIFA World Cup?", ["Morocco", "Tunisia", "Ghana", "Cameroon"], "Cameroon"),
    new Question("Which African team has made the most appearances in the African Cup of Nation?", ["Mali", "Egypt", "Cameroon", "South Africa"], "Egypt")
]

const championLeagueQuestions = [
    new Question("Which country won the UEFA European Football Championship in 2008 by beating Germany in the finals?", ["England", "Spain", "Russia", "Italy"], "Spain"),
    new Question("What country hosted the 1996 UEFA European Football Championship?", ["Japan", "Sweden", "Ireland", "England"], "England"),
    new Question("Which country won the UEFA European Football Championship in 2004 by beating Portugal in the finals?", ["Italy", "Germany", "Greece", "Spain"], "Greece"),
    new Question("What shape is a standard football pitch on which professional matches are played?", ["Circle", "Rectangle", "Square", "Triangle"], "Rectangle")
]

const fifaClubWorldCupQuestions = [
    new Question("What kind of animal is Fuleco, the mascot for FIFA World Cup 2014?", ["Armadillo", "Otter", "Giant Anteater", "Alpaca"], "Armadillo")
]

const laligaQuestions = [
    new Question("What is La Liga?", ["Men's professional football league in Spain", "Women's professional football league in Spain", "professional football league in France", "professional football league in Brazil"], "Men's professional football league in Spain"),
    new Question("Who won most La Liga titles?", ["Sevilla", "Chelsea", "Real Madrid", "Atletico Madrid"], "Real Madrid"),
    new Question("How often is the La Liga held?", ["Every Year", "Every after 2 Years", "Every after 3 Years", "Every after 4 Years"], "Every Year"),
    new Question("Who is the leading goal scorer in La Liga history?", ["Lionel Messi", "Cristiano Ronaldo", "Telmo Zarra", "Hugo Sanchez"], "Lionel Messi"),
    new Question("Which club has the highest number of trophies in Spain?", ["Atletico Madrid", "Espanyol", "Barcelona", "Real Madrid"], "Real Madrid"),
    new Question("Which club has won most Copa del Rey?", ["Real Madrid", "Barcelona", "Sevilla", "Osasuna"], "Barcelona"),
    new Question("Which player has been named as the La Liga's all time best defender a record five times?", ["Carlos Puyol", "Diego Godin", "Gerard Pique", "Sergio Ramos"], "Sergio Ramos"),
    new Question("Which stadium in Spain has the highest seating capacity with 99,354 seats?", ["RCDE Stadium", "Estadio Manuel Martinez Valero", "Camp Nou", "Estadio Santiago Bernabeu"], "Camp Nou"),
    new Question("Messi scored his first ever hat trick against which spanish club?", ["Getafe", "Real Madrid", "Real Betis", "Athletic Bilbao"], "Real Madrid"),
    new Question("2010 Fifa world cup best player name Diego Forlan who played which spanish clubs?", ["Villareal & Sevilla", "Villareal & Atletico Madrid", "Real Madrid & Real Sociedad", "Atletico Madrid & Real Betis"], "Villareal & Atletico Madrid"),
    new Question("How often that former barcelona star stricker Johan Cruyff won the ballon d'or?", ["Two times", "One time", "Four times", "Three times"], "Three times"),
    new Question("Which year did Messi scored his first ever hat trick against Real Madrid?", [2007, 2005, 2004, 2006], 2007),
    new Question("Which spanish club has accepted 'Visit Maldives' sponsorship?", ["Sporting de Gijon", "RCD Mallorca", "Celta de Vigo", "CA Osasuna"], "Celta de Vigo"),
    new Question("Which is the oldest club in Spain?", ["Athletic Club", "Real Madrid", "Sevilla", "Barcelona"], "Sevilla"),
    new Question("Who has won the most number of 'Zamora Trophy' by keeping higest amount of clean sheets in La Liga history?", ["Victor Valdes", "Iker Casillas", "Mark-Andre ter Stegen", "Jan Oblak"], "Jan Oblak"),
    new Question("Who won La Liga best player 2015/2016?", ["Lionel Messi", "Antonio Griezmann", "Cristiano Ronaldo", "Luis Suarez"], "Antonio Griezmann"),
    new Question("How many times did Cristiano Ronaldo win the La Liga best player of the year?", ["One", "Four", "Two", "Three"], "One"),
    new Question("Which team won most La Liga titles?", ["Real Madrid", "Atletico Madrid", "Barcelona", "Athletic Club"], "Real Madrid"),
    new Question("Who scored most hat-tricks in La Liga history?", ["Cristiano Ronaldo", "Roberto Soldado", "Diego Forlan", "Lionel Messi"], "Lionel Messi"),
    new Question("Who is the highest goal scorer in La Liga history?", ["Hugo Sanchez", "Telmo Zarra", "Lionel Messi", "Cristiano Ronaldo"], "Lionel Messi"),
    new Question("Which club has the most trophies in Spain?", ["Barcelona", "Real Madrid", "Espanyol", "Racing Santander"], "Real Madrid"),
    new Question("Who has the La Liga most appearances of all time?", ["Iker Casillas", "Raul Gonzalez", "Andoni Zubizaretta", "Barcelona"], "Andoni Zubizaretta"),
    new Question("Which club won the league title in successive years in 1983 and 1984?", ["Real Madrid", "Athletic Bilbao", "Real Sociedad", "Barcelona"], "Athletic Bilbao"),
    new Question("Which club in Spain has finished runners-up in La Liga the most number of times?", ["Valencia", "Barcelona", "Atletico Madrid", "Real Oviedo"], "Barcelona"),
    new Question("With which club did Xabi Alonso's father win the league in the 1980s two years in a row?", ["Real Sociedad", "Athletic Bilbao", "Real Madrid", "Real Betis"], "Real Sociedad"),
    new Question("In which year did Las Palmas finish second in La Liga?", [1979, 1959, 1989, 1969], 1969),
    new Question("Along with Real Madrid and Barcelona, which is the only other club never to have played outside the Spanish top flight?", ["Sevilla", "Valencia", "Deportivo La Coruna", "Athletic Bilbao"], "Athletic Bilbao"),
    new Question("How many times have Barcelona and Real Madrid both failed to finish in the top-two in La Liga?", [9, 11, 0, 6], 11),
    new Question("Who is the all-time top scorer in La Liga history still playing in Spain or elsewhere?", ["Raul", "Lionel Messi", "David Villa", "Samuel Eto'o"], "Raul"),
    new Question("Who amoung these players has won the league with both Barcelona and Real Madrid?", ["Robert Prosinecki", "Samuel Eto'o", "Javier Saviola", "Albert Celades"], "Albert Celades")
]

const tennisQuestions = [
    new Question("Who was the first mas to win 20 Grand Slam men's singles titles in the Open era?", ["Jannik Sinner", "Roger Federer", "Carlos Alcaraz", "Novak Djokovic"], "Roger Federer"),
    new Question("What was the title of the exhibition tennis match between Billie Jean King and Bobby Riggs?", ["The Battle of the Sexes", "The Battle of the six", "The Battle of the Seven", "The Battle of the Seed"], "The Battle of the Sexes"),
    new Question("What is the name of Andy and Jamie Murray's mother?", ["Angelique Kerber", "Naomi Osaka", "Judy Murray", "Serena Williams"], "Judy Murray"),
    new Question("What is the technical term for a 40-40 score in tennis?", ["Love", "A tie", "Advantage", "Deuce"], "Deuce"),
    new Question("Which tennis player had their Australian visa cancelled in 2022 because of their Covid-19 vaccination status?", ["Aryna Sabalenka", "Alexander Zverev", "Novak Djokovic", "Roger Federer"], "Novak Djokovic"),
    new Question("In what US state does the Indian Wells tournament take place?", ["Florida", "California", "New Jersey", "Texas"], "California"),
    new Question("Which male tennis player was consistently ranked in the top 10 between 2005 and 2023?", ["Taylor Fritz", "Rafael Nadal", "Jose Acasuso", "Ronald Agenor"], "Rafael Nadal"),
    new Question("Which former world number one tennis player was nicknamed A-Rod?", ["Wilmer Allison", "Novak Djokovic", "Manuel Alonso", "Andy Roddick"], "Andy Roddick"),
    new Question("Which Norwegian tennis player did Carlos Alcaraz beat in the 2022 US Open Final?", ["Vladimir Zednik", "Opelka Reilly", "Casper Ruud", "Nava Emilio"], "Casper Ruud"),
    new Question("ATP is a governing body of the men's professional tennis circuits. But what does acronym ATP stand for?", ["The Association of Tennis Professionals", "The Ace of Tennis Professional", "The Association of Tennis Points", "The Association of Tennis Professional"], "The Association of Tennis Professionals")
]


// creating questions category
const priemierLeagueCategory = new QuestionCategory("Premier League quiz questions", premierLeagueQuestions);
const WorldCupCategory = new QuestionCategory("World Cup quiz questions", WorldCupQuestions);
const africaCategory = new QuestionCategory("Africa quiz questions", AfricaQuestions);
const championLeagueCategory = new QuestionCategory("Champions League quiz questions", championLeagueQuestions);
const fifaClubWorldCupCategory = new QuestionCategory("FIFA Club World Cup quiz questions" ,fifaClubWorldCupQuestions);
const laligaCategory = new QuestionCategory("La Liga quiz questions", laligaQuestions);
const tennisCategory = new QuestionCategory("Tennis quiz questions", tennisQuestions);


// taking question category titles
const allCategories = [
    priemierLeagueCategory,
    WorldCupCategory, 
    africaCategory,
    championLeagueCategory,
    fifaClubWorldCupCategory,
    laligaCategory,

    tennisCategory
];