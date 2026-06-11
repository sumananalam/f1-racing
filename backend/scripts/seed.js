const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

// Load environment variables
dotenv.config();

const User = require('../models/User');
const Team = require('../models/Team');
const Driver = require('../models/Driver');
const Race = require('../models/Race');
const News = require('../models/News');
const Favorite = require('../models/Favorite');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/f1racing';

const seedData = async () => {
  try {
    console.log('Connecting to database for seeding...');
    await mongoose.connect(MONGO_URI);
    console.log('Database connected. Clearing existing collections...');

    // Clear all existing data
    await User.deleteMany({});
    await Team.deleteMany({});
    await Driver.deleteMany({});
    await Race.deleteMany({});
    await News.deleteMany({});
    await Favorite.deleteMany({});

    console.log('Existing collections cleared. Seeding starting accounts...');

    // 1. Seed Users (passwords hashed automatically via User model pre-save hook)
    const adminUser = await User.create({
      name: 'F1 Administrator',
      email: 'admin@f1.com',
      password: 'admin123', // Hashes to bcrypt in pre-save hook
      role: 'admin'
    });

    const regularUser = await User.create({
      name: 'Lewis Fan',
      email: 'user@f1.com',
      password: 'user123',
      role: 'user'
    });

    // Create empty favorites lists
    await Favorite.create({ user: adminUser._id, drivers: [], teams: [] });
    const userFavs = await Favorite.create({ user: regularUser._id, drivers: [], teams: [] });

    console.log('User accounts seeded.');

    // 2. Seed Teams (Constructors)
    const teamsData = [
      {
        name: 'Scuderia Ferrari',
        principal: 'Frédéric Vasseur',
        chassis: 'SF-24',
        engine: 'Ferrari',
        hq: 'Maranello, Italy',
        points: 270,
        podiums: 825,
        wins: 245,
        championships: 16,
        color: '#E10600',
        image: 'ferrari'
      },
      {
        name: 'Red Bull Racing',
        principal: 'Christian Horner',
        chassis: 'RB20',
        engine: 'Honda RBPT',
        hq: 'Milton Keynes, United Kingdom',
        points: 301,
        podiums: 278,
        wins: 121,
        championships: 6,
        color: '#0600EF',
        image: 'redbull'
      },
      {
        name: 'Mercedes-AMG Petronas',
        principal: 'Toto Wolff',
        chassis: 'W15',
        engine: 'Mercedes',
        hq: 'Brackley, United Kingdom',
        points: 151,
        podiums: 291,
        wins: 125,
        championships: 8,
        color: '#00A19B',
        image: 'mercedes'
      },
      {
        name: 'McLaren F1 Team',
        principal: 'Andrea Stella',
        chassis: 'MCL38',
        engine: 'Mercedes',
        hq: 'Woking, United Kingdom',
        points: 212,
        podiums: 508,
        wins: 185,
        championships: 8,
        color: '#FF8700',
        image: 'mclaren'
      },
      {
        name: 'Aston Martin Aramco',
        principal: 'Mike Krack',
        chassis: 'AMR24',
        engine: 'Mercedes',
        hq: 'Silverstone, United Kingdom',
        points: 58,
        podiums: 10,
        wins: 0,
        championships: 0,
        color: '#006F62',
        image: 'astonmartin'
      }
    ];

    const seededTeams = await Team.insertMany(teamsData);
    console.log(`${seededTeams.length} Constructor teams seeded.`);

    // Helper map to lookup team ObjectIds by name
    const teamMap = {};
    seededTeams.forEach(team => {
      teamMap[team.name] = team._id;
    });

    // 3. Seed Drivers
    const driversData = [
      {
        name: 'Charles Leclerc',
        number: 16,
        code: 'LEC',
        nationality: 'Monegasque',
        dob: new Date('1997-10-16'),
        bio: 'Charles Leclerc is a Monegasque racing driver currently competing in Formula One for Scuderia Ferrari. He won the GP3 Series championship in 2016 and the FIA Formula 2 Championship in 2017. He made his Formula One debut in 2018 for Sauber, and moved to Scuderia Ferrari in 2019.',
        points: 138,
        podiums: 36,
        wins: 6,
        championships: 0,
        team: teamMap['Scuderia Ferrari'],
        image: 'leclerc'
      },
      {
        name: 'Carlos Sainz',
        number: 55,
        code: 'SAI',
        nationality: 'Spanish',
        dob: new Date('1994-09-01'),
        bio: 'Carlos Sainz Vázquez de Castro is a Spanish racing driver competing in Formula One for Scuderia Ferrari. Known as "Smooth Operator", Sainz has earned reputation for outstanding tactical driving and consistency.',
        points: 108,
        podiums: 22,
        wins: 3,
        championships: 0,
        team: teamMap['Scuderia Ferrari'],
        image: 'sainz'
      },
      {
        name: 'Max Verstappen',
        number: 1,
        code: 'VER',
        nationality: 'Dutch',
        dob: new Date('1997-09-30'),
        bio: 'Max Emilian Verstappen is a Dutch racing driver competing in Formula One for Red Bull Racing. He is a three-time Formula One World Champion (2021, 2022, 2023). Verstappen is the youngest ever driver to compete in Formula One and holds the record for most wins in a single season.',
        points: 194,
        podiums: 105,
        wins: 60,
        championships: 3,
        team: teamMap['Red Bull Racing'],
        image: 'verstappen'
      },
      {
        name: 'Sergio Perez',
        number: 11,
        code: 'PER',
        nationality: 'Mexican',
        dob: new Date('1990-01-26'),
        bio: 'Sergio Michel "Checo" Pérez Mendoza is a Mexican racing driver who competes in Formula One for Red Bull Racing. He is known for his excellent tyre management and defensive skills, capturing numerous street circuit wins.',
        points: 107,
        podiums: 39,
        wins: 6,
        championships: 0,
        team: teamMap['Red Bull Racing'],
        image: 'perez'
      },
      {
        name: 'Lewis Hamilton',
        number: 44,
        code: 'HAM',
        nationality: 'British',
        dob: new Date('1985-01-07'),
        bio: 'Sir Lewis Carl Davidson Hamilton MBE HonFREng is a British racing driver competing in Formula One for Mercedes-AMG. He holds the record for the most wins (103), pole positions (104), and podium finishes (197) in Formula One history, alongside a record-tying 7 World Championships.',
        points: 70,
        podiums: 197,
        wins: 103,
        championships: 7,
        team: teamMap['Mercedes-AMG Petronas'],
        image: 'hamilton'
      },
      {
        name: 'George Russell',
        number: 63,
        code: 'RUS',
        nationality: 'British',
        dob: new Date('1998-02-15'),
        bio: 'George William Russell is a British racing driver competing in Formula One for Mercedes-AMG. Russell won the Formula 2 Championship in 2018 and has established himself as a qualifying specialist.',
        points: 81,
        podiums: 11,
        wins: 2,
        championships: 0,
        team: teamMap['Mercedes-AMG Petronas'],
        image: 'russell'
      },
      {
        name: 'Lando Norris',
        number: 4,
        code: 'NOR',
        nationality: 'British',
        dob: new Date('1999-11-13'),
        bio: 'Lando Norris is a Belgian-British racing driver competing in Formula One for McLaren. Norris took his first F1 victory at the 2024 Miami Grand Prix, highlighting his transition into a title-contending driver.',
        points: 131,
        podiums: 17,
        wins: 1,
        championships: 0,
        team: teamMap['McLaren F1 Team'],
        image: 'norris'
      },
      {
        name: 'Oscar Piastri',
        number: 81,
        code: 'PIA',
        nationality: 'Australian',
        dob: new Date('2001-04-06'),
        bio: 'Oscar Jack Piastri is an Australian racing driver competing in Formula One for McLaren. Having won Formula 3 in 2020 and Formula 2 in 2021 consecutively, he is widely regarded as one of the most talented rookies in recent years.',
        points: 81,
        podiums: 3,
        wins: 0,
        championships: 0,
        team: teamMap['McLaren F1 Team'],
        image: 'piastri'
      },
      {
        name: 'Fernando Alonso',
        number: 14,
        code: 'ALO',
        nationality: 'Spanish',
        dob: new Date('1981-07-29'),
        bio: 'Fernando Alonso Díaz is a Spanish racing driver who competes in Formula One for Aston Martin. He won the World Drivers\' Championship in 2005 and 2006 with Renault, and remains one of the longest-standing legends in the sport.',
        points: 41,
        podiums: 106,
        wins: 32,
        championships: 2,
        team: teamMap['Aston Martin Aramco'],
        image: 'alonso'
      }
    ];

    const seededDrivers = await Driver.insertMany(driversData);
    console.log(`${seededDrivers.length} Drivers seeded.`);

    // Helper map to lookup driver ObjectIds by code
    const driverMap = {};
    seededDrivers.forEach(driver => {
      driverMap[driver.code] = driver._id;
    });

    // Populate user favorites with Leclerc and Ferrari
    userFavs.drivers.push(driverMap['LEC']);
    userFavs.teams.push(teamMap['Scuderia Ferrari']);
    await userFavs.save();

    // 4. Seed Races (Calendar)
    const racesData = [
      {
        round: 1,
        name: 'Bahrain Grand Prix',
        circuit: 'Bahrain International Circuit',
        location: 'Sakhir, Bahrain',
        date: new Date('2026-03-02T18:00:00Z'),
        laps: 57,
        length: '5.412 km',
        distance: '308.238 km',
        lapRecord: '1:31.447 - Pedro de la Rosa (2005)',
        description: 'The Bahrain Grand Prix is a Formula One Championship race in Bahrain. It is held in the evening under state-of-the-art floodlights, starting the season with spectacular night racing.',
        status: 'Completed',
        winner: driverMap['VER']
      },
      {
        round: 2,
        name: 'Saudi Arabian Grand Prix',
        circuit: 'Jeddah Corniche Circuit',
        location: 'Jeddah, Saudi Arabia',
        date: new Date('2026-03-09T20:00:00Z'),
        laps: 50,
        length: '6.174 km',
        distance: '308.450 km',
        lapRecord: '1:30.734 - Lewis Hamilton (2021)',
        description: 'The fastest street track on the F1 calendar. Drivers brush past concrete walls at average speeds exceeding 250 km/h under the lights of Jeddah.',
        status: 'Completed',
        winner: driverMap['VER']
      },
      {
        round: 3,
        name: 'Monaco Grand Prix',
        circuit: 'Circuit de Monaco',
        location: 'Monte Carlo, Monaco',
        date: new Date('2026-05-24T15:00:00Z'),
        laps: 78,
        length: '3.337 km',
        distance: '260.286 km',
        lapRecord: '1:12.909 - Lewis Hamilton (2021)',
        description: 'The jewel in the Formula 1 crown. Monaco is a historic circuit requiring absolute precision, where overtaking is nearly impossible and grid position is key.',
        status: 'Completed',
        winner: driverMap['LEC']
      },
      {
        round: 4,
        name: 'British Grand Prix',
        circuit: 'Silverstone Circuit',
        location: 'Silverstone, United Kingdom',
        date: new Date('2026-07-05T15:00:00Z'),
        laps: 52,
        length: '5.891 km',
        distance: '306.198 km',
        lapRecord: '1:27.097 - Max Verstappen (2020)',
        description: 'Silverstone is one of the oldest, fastest, and most famous tracks in Formula 1 history. Featuring legendary corners like Copse, Becketts, and Chapel, it puts aerodynamic performance to the ultimate test.',
        status: 'Upcoming',
        winner: null
      },
      {
        round: 5,
        name: 'Italian Grand Prix',
        circuit: 'Autodromo Nazionale Monza',
        location: 'Monza, Italy',
        date: new Date('2026-09-06T15:00:00Z'),
        laps: 53,
        length: '5.793 km',
        distance: '306.900 km',
        lapRecord: '1:21.046 - Rubens Barrichello (2004)',
        description: 'Known as the "Temple of Speed", Monza is the home race of Scuderia Ferrari. Flat-out straights, heavy braking zones, and red-clad Tifosi fans characterize this historic GP.',
        status: 'Upcoming',
        winner: null
      }
    ];

    const seededRaces = await Race.insertMany(racesData);
    console.log(`${seededRaces.length} Race events seeded in calendar.`);

    // 5. Seed News Articles
    const newsData = [
      {
        title: 'Leclerc Secures Historic Home Victory in Monaco!',
        content: 'Charles Leclerc finally broke his Monaco curse, leading from pole position to take an emotional home victory at the Monaco Grand Prix. The Scuderia Ferrari driver defended his position through a red-flagged opening lap restart and controlled the pace flawlessly, finishing ahead of McLaren\'s Lando Norris and teammate Carlos Sainz.\n\n"It means a lot. It\'s the race that made me dream of becoming a Formula One driver," said a tearful Leclerc on the podium. The win narrows the championship lead of Max Verstappen, who finished down in sixth after qualifying issues.',
        summary: 'Charles Leclerc wins his home Grand Prix in Monaco, leading Ferrari to a historic victory ahead of Norris and Sainz.',
        author: 'F1 Editorial',
        image: 'monaco_win'
      },
      {
        title: 'New Aerodynamic Regulations Proposed for 2026 Season',
        content: 'The FIA has released details of the highly anticipated 2026 technical regulations, featuring active aerodynamics, smaller chassis weights, and an increased electrical power split in the hybrid engines. Teams will see shorter, narrower cars aimed at improving raceability and reducing weight.\n\nThe new designs will feature active wings to decrease drag on straights and increase downforce in corners, raising excitement for strategic wheel-to-wheel battles.',
        summary: 'The FIA reveals technical parameters for the 2026 F1 regulations, highlighting agile designs and active aerodynamics.',
        author: 'Technical Team',
        image: 'regulations'
      },
      {
        title: 'Hamilton Reflects on Upcoming Transition to Ferrari',
        content: 'Seven-time World Champion Lewis Hamilton has spoken about the emotional challenge of leaving Mercedes at the end of the year to join Ferrari. Hamilton, who has driven for Mercedes since 2013, stated that the opportunity to wear Ferrari Red is a childhood dream he couldn\'t pass up.\n\n"I\'m fully focused on delivering for Mercedes this year, but looking towards Maranello, it\'s an exciting new chapter. Ferrari has a unique aura, and I want to help them fight for championships again," Hamilton commented in a pre-race interview.',
        summary: 'Lewis Hamilton shares his excitement and challenges regarding his sensational move to Scuderia Ferrari in 2025.',
        author: 'F1 Insider',
        image: 'hamilton_ferrari'
      }
    ];

    const seededNews = await News.insertMany(newsData);
    console.log(`${seededNews.length} News articles seeded.`);

    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`);
    process.exit(1);
  }
};

seedData();
