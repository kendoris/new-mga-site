'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import ImageGallery from '@/components/ImageGallery';

type Category = 'all' | 'vintage' | 'restoration' | 'shows' | 'trips' | 'press';

const galleryCategories: Record<Category, string> = {
  all: 'All Photos',
  vintage: 'Vintage',
  restoration: 'Restoration',
  shows: 'Car Shows',
  trips: 'Road Trips',
  press: 'Press & Media',
};

const galleryImages: Array<{ src: string; alt: string; caption?: string; category: Category }> = [
  // Vintage
  { src: '/images/MelonMGA-Day1.jpg', alt: 'Day 1 with the MGA', caption: "Melon's new MGA - 1968", category: 'vintage' },
  { src: '/images/Melon and cars 1969.jpg', alt: 'Melon and cars 1969', caption: 'Christmas 1969 - Two roadsters', category: 'vintage' },
  { src: '/images/mga_and_christmas_tree.jpg', alt: 'MGA with Christmas tree', caption: 'Feeding the A some pine!', category: 'vintage' },
  { src: '/images/melonandtree.jpg', alt: 'Melon and tree', caption: 'Another MGA in the background', category: 'vintage' },
  { src: '/images/mgabefore.jpg', alt: 'MGA before restoration', caption: 'Before restoration - 2004', category: 'vintage' },
  { src: '/images/troopergiveswarning.jpg', alt: 'Trooper gives warning', caption: 'Roadside Repairs - 1970', category: 'vintage' },
  { src: '/images/fuelpump.jpg', alt: 'Fuel pump repair', caption: 'Fuel pump fix on the road', category: 'vintage' },

  // Restoration
  { src: '/images/melonhelps.jpg', alt: 'Melon helps with engine', caption: 'February 2004 - Engine work', category: 'restoration' },
  { src: '/images/body_off.jpg', alt: 'Body off frame', caption: 'July 2004 - Body off and primed', category: 'restoration' },
  { src: '/images/dcp_0027.jpg', alt: 'Frame sandblasted', caption: 'Frame ready for primer', category: 'restoration' },
  { src: '/images/Welding Drivers lower doorsil.jpg', alt: 'Welding door sill', caption: 'August 2004 - Welding work', category: 'restoration' },
  { src: '/images/frontwithbumper.jpg', alt: 'Front with bumper', caption: 'Coming together', category: 'restoration' },
  { src: '/images/suspensionwork.jpg', alt: 'Suspension work', caption: 'Suspension rebuild', category: 'restoration' },
  { src: '/images/wheel_well.jpg', alt: 'Wheel well work', caption: 'December 2004 - Body work', category: 'restoration' },
  { src: '/images/left_front.jpg', alt: 'Left front view', caption: 'Left front progress', category: 'restoration' },
  { src: '/images/back_with_bumper.jpg', alt: 'Back with bumper', caption: 'Rear end coming together', category: 'restoration' },
  { src: '/images/ken_and_kyle_mga.jpg', alt: 'Ken and Kyle with MGA', caption: 'First ride - October 31, 2004', category: 'restoration' },

  // Shows
  { src: '/images/Pigeon Key.jpg', alt: 'Pigeon Key', caption: 'Key West Regional 2006', category: 'shows' },
  { src: '/images/MelonDiningCarSmall.jpg', alt: 'Melon in dining car', caption: 'Key West 2006 - Train ride', category: 'shows' },
  { src: '/images/MGAsOnthebridge.jpg', alt: 'MGAs on the bridge', caption: 'Key West 2006 - Bridge crossing', category: 'shows' },
  { src: '/images/Waiting for the Parade to begin.jpg', alt: 'Waiting for parade', caption: 'Key West 2006 - Parade lineup', category: 'shows' },
  { src: '/images/KW-KeyLargo.jpg', alt: 'Ken and Melon with the A in Key Largo', caption: 'Key West 2006 - Key Largo', category: 'shows' },
  { src: '/images/KW-ConchAirForce.jpg', alt: 'Conch Republic Air Force', caption: 'Key West 2006 - Conch Republic Air Force', category: 'shows' },
  { src: '/images/KW-MardiGras.jpg', alt: 'Melon dressed for the parade', caption: 'Key West 2006 - Melon on parade', category: 'shows' },
  { src: '/images/KW-Butterfly.jpg', alt: 'Ken, Fred Skomp and Tim Coyne', caption: 'Key West 2006 - Ken, Fred Skomp & Tim Coyne', category: 'shows' },
  { src: '/images/IMG_1592.jpg', alt: 'Savannah gathering', caption: 'Savannah Regional 2013', category: 'shows' },
  { src: '/images/RhettInn.jpg', alt: 'Rhett Inn', caption: 'Savannah 2013 - Rhett Inn', category: 'shows' },
  { src: '/images/MGA in Beaufort.JPG', alt: 'MGA in Beaufort', caption: 'Savannah 2013 - Beaufort stop', category: 'shows' },
  { src: '/images/Magnette and As.jpg', alt: 'Magnette and As', caption: 'Savannah 2013 - Car show', category: 'shows' },
  { src: '/images/MelonAtTybeeLighthouse.JPG', alt: 'Tybee Lighthouse', caption: 'Savannah 2013 - Tybee Island', category: 'shows' },
  { src: '/images/MGAsBiltmore.jpg', alt: 'MGAs at Biltmore', caption: 'Asheville GT 2013', category: 'shows' },
  { src: '/images/Ranchero.jpg', alt: 'Ranchero', caption: 'Asheville 2013 - Ranchero spotted', category: 'shows' },
  { src: '/images/LargeBeer.jpg', alt: 'Large beer', caption: 'Asheville 2013 - Local brewery', category: 'shows' },
  { src: '/images/FishStone.jpg', alt: 'Fish Stone', caption: 'Asheville 2013', category: 'shows' },
  { src: '/images/Melon&AlanaBiltmore.jpg', alt: 'Melon and Alana at Biltmore', caption: 'Asheville 2013 - Biltmore Estate', category: 'shows' },

  // Trips - Cape Breton 2010
  { src: '/images/CabotTrailfromAir.jpg', alt: 'Cabot Trail from air', caption: 'Cape Breton 2010', category: 'trips' },
  { src: '/images/IMG_2252.JPG', alt: 'Cape Breton scenery', caption: 'Cape Breton 2010', category: 'trips' },
  { src: '/images/IMG_2181.JPG', alt: 'Cape Breton drive', caption: 'Cape Breton 2010', category: 'trips' },
  { src: '/images/IMG_2226.JPG', alt: 'Cape Breton views', caption: 'Cape Breton 2010', category: 'trips' },
  { src: '/images/IMG_2065.JPG', alt: 'Cape Breton adventure', caption: 'Cape Breton 2010', category: 'trips' },

  // Trips - Ottawa GT-39 2014
  { src: '/images/MelonErieCanal.jpg', alt: 'Erie Canal', caption: 'Ottawa GT-39 2014', category: 'trips' },
  { src: '/images/MapSacketsHarbor.jpg', alt: 'Sackets Harbor map', caption: 'Ottawa 2014 - Route planning', category: 'trips' },
  { src: '/images/ClubSackets.jpg', alt: 'Club at Sackets', caption: 'Ottawa 2014 - Sackets Harbor', category: 'trips' },
  { src: '/images/MGAsFerry2.jpg', alt: 'MGAs on ferry', caption: 'Ottawa 2014 - Ferry crossing', category: 'trips' },
  { src: '/images/MGAsFerry.jpg', alt: 'MGAs boarding ferry', caption: 'Ottawa 2014 - Ferry ride', category: 'trips' },
  { src: '/images/K&MatCarShow.jpg', alt: 'K and M at car show', caption: 'Ottawa 2014 - Car show', category: 'trips' },
  { src: '/images/DriveIn.jpg', alt: 'Drive-in theater', caption: 'Ottawa 2014 - Drive-in movie', category: 'trips' },

  // Trips - Wedding
  { src: '/images/WeddingCoverMGA.jpg', alt: 'Wedding cover with MGA', caption: "Our Daughter's Wedding", category: 'trips' },
  { src: '/images/314.jpg', alt: 'Wedding ceremony', caption: 'Wedding Day', category: 'trips' },
  { src: '/images/320.jpg', alt: 'Wedding celebration', caption: 'Wedding celebration', category: 'trips' },
  { src: '/images/524.jpg', alt: 'Wedding MGA', caption: 'MGA at the wedding', category: 'trips' },
  { src: '/images/525.jpg', alt: 'Wedding departure', caption: 'Wedding send-off', category: 'trips' },
  { src: '/images/KarenPeteDriveAway.jpg', alt: 'Wedding drive away', caption: 'Driving off into the sunset', category: 'trips' },

  // Trips - 50th Anniversary
  { src: '/images/morgan-plus8-bw.jpg', alt: 'Morgan Plus 8 black and white', caption: '50th Anniversary Trip - Morgan Plus 8', category: 'trips' },
  { src: '/images/Morgan.jpg', alt: 'Morgan car', caption: '50th Anniversary Trip - Morgan', category: 'trips' },
  { src: '/images/KimberHouse.jpg', alt: 'Kimber House', caption: '50th Anniversary - Kimber House', category: 'trips' },
  { src: '/images/MGADay.jpg', alt: 'MGA Day', caption: '50th Anniversary - MGA Day', category: 'trips' },
  { src: '/images/MorganLakeDistrict.jpg', alt: 'Morgan in Lake District', caption: '50th Anniversary - Lake District', category: 'trips' },
  { src: '/images/MOGBumper.jpg', alt: 'MOG Bumper', caption: '50th Anniversary - Morgan factory', category: 'trips' },
  { src: '/images/E-Jag.jpg', alt: 'E-Type Jaguar', caption: '50th Anniversary - E-Type spotted', category: 'trips' },
  { src: '/images/WiperDeparts.jpg', alt: 'Wiper departs', caption: '50th Anniversary - Departure', category: 'trips' },
  { src: '/images/Toolkit.jpg', alt: 'Toolkit', caption: '50th Anniversary - Prepared!', category: 'trips' },
  { src: '/images/Melon&Lads.jpg', alt: 'Melon and the lads', caption: '50th Anniversary - New friends', category: 'trips' },
  { src: '/images/Cavern.jpg', alt: 'Cavern', caption: '50th Anniversary - Cave visit', category: 'trips' },
  { src: '/images/CliffsOfMoher.jpg', alt: 'Cliffs of Moher', caption: '50th Anniversary - Cliffs of Moher', category: 'trips' },
  { src: '/images/Dingle.jpg', alt: 'Dingle', caption: '50th Anniversary - Dingle Peninsula', category: 'trips' },
  { src: '/images/DingleWideView.jpg', alt: 'Dingle wide view', caption: '50th Anniversary - Dingle views', category: 'trips' },

  // Trips - Colorado GT-47 2022
  { src: '/images/GT-47 Poster.jpeg', alt: 'GT-47 Poster', caption: 'Colorado GT-47 2022', category: 'trips' },
  { src: '/images/TotalTripGT-47.jpeg', alt: 'Total trip GT-47', caption: 'Colorado 2022 - Trip overview', category: 'trips' },
  { src: '/images/Passenger side rear profile.png', alt: 'Passenger side rear', caption: 'Colorado 2022 - Ready to go', category: 'trips' },
  { src: '/images/Flags.jpeg', alt: 'Flags', caption: 'Colorado 2022 - On the road', category: 'trips' },
  { src: '/images/3States.jpeg', alt: 'Three states', caption: 'Colorado 2022 - Three states corner', category: 'trips' },
  { src: '/images/Cairo_IL_Mississippi_R_Bridge_P6190061.jpg', alt: 'Cairo IL Mississippi Bridge', caption: 'Colorado 2022 - Mississippi crossing', category: 'trips' },
  { src: '/images/TomCruise.jpeg', alt: 'Tom Cruise encounter', caption: 'Colorado 2022 - Celebrity sighting!', category: 'trips' },
  { src: '/images/HelloColorado.jpeg', alt: 'Hello Colorado', caption: 'Colorado 2022 - Welcome sign', category: 'trips' },
  { src: '/images/GardenGods.jpeg', alt: 'Garden of the Gods', caption: 'Colorado 2022 - Garden of the Gods', category: 'trips' },
  { src: '/images/GlenEyrie.jpeg', alt: 'Glen Eyrie Castle', caption: 'Colorado 2022 - Glen Eyrie', category: 'trips' },
  { src: '/images/HighTea.jpeg', alt: 'High Tea', caption: 'Colorado 2022 - High Tea', category: 'trips' },
  { src: '/images/Broadmoor.jpeg', alt: 'The Broadmoor', caption: 'Colorado 2022 - The Broadmoor', category: 'trips' },
  { src: '/images/GoldenBeeBar.jpeg', alt: 'Golden Bee Bar', caption: 'Colorado 2022 - Golden Bee', category: 'trips' },
  { src: '/images/Melon&KarenFarmerMkt.jpeg', alt: 'Melon and Karen at Farmer Market', caption: 'Colorado 2022 - Farmer Market', category: 'trips' },
  { src: '/images/LastDay.jpeg', alt: 'Last day', caption: 'Colorado 2022 - Final day', category: 'trips' },

  // Trips - Manatees / GOF South 2024
  { src: '/images/Ken Sunset Grystal River Resort.jpeg', alt: 'Ken at Crystal River sunset', caption: 'Manatees 2024 - Crystal River Resort', category: 'trips' },
  { src: '/images/IMG_3259.jpeg', alt: 'Melon swimming with manatees', caption: 'Manatees 2024 - Swimming with manatees', category: 'trips' },
  { src: '/images/IMG_3237.jpeg', alt: 'Melon with MGA by the water', caption: 'Manatees 2024 - Florida coastline', category: 'trips' },
  { src: '/images/IMG_3255.jpeg', alt: 'Melon at Peck\'s Old Port Cove', caption: 'Manatees 2024 - Peck\'s Old Port Cove', category: 'trips' },
  { src: '/images/Melon with tray of oysters.jpeg', alt: 'Fresh Gulf oysters', caption: 'Manatees 2024 - Gulf oysters', category: 'trips' },
  { src: '/images/IMG_3292.jpeg', alt: 'Panhandle beach panorama', caption: 'Manatees 2024 - Florida Panhandle', category: 'trips' },
  { src: '/images/IMG_3301.jpeg', alt: 'Ken on the beach', caption: 'Manatees 2024 - Panhandle beach', category: 'trips' },
  { src: '/images/IMG_3299.jpeg', alt: 'Melon on the beach', caption: 'Manatees 2024 - Crystal clear water', category: 'trips' },
  { src: '/images/IMG_3289.jpeg', alt: 'MGA in Rosemary Beach', caption: 'Manatees 2024 - Rosemary Beach', category: 'trips' },

  // Press & Media - WSJ Article 2022
  { src: '/images/wsj/wsj-hero.jpg', alt: 'Ken and Melon with the MGA in Beaufort', caption: 'WSJ "My Ride" Feature - October 2022', category: 'press' },
  { src: '/images/wsj/wsj-car-solo.jpg', alt: 'The 1962 MG MGA in Old English White', caption: 'WSJ 2022 - $800 over 50 years ago', category: 'press' },
  { src: '/images/wsj/wsj-side-profile.jpg', alt: 'MGA side profile under Spanish moss', caption: 'WSJ 2022 - Built 1955-1962', category: 'press' },
  { src: '/images/wsj/wsj-interior-seats.jpg', alt: 'Restored red leather interior', caption: 'WSJ 2022 - Extensive restoration', category: 'press' },
  { src: '/images/wsj/wsj-interior-overview.jpg', alt: 'Interior overview from rear', caption: 'WSJ 2022 - Interior overview', category: 'press' },
  { src: '/images/wsj/wsj-luggage-rack.jpg', alt: 'Luggage rack and MG logo', caption: 'WSJ 2022 - Classic details', category: 'press' },
  { src: '/images/wsj/wsj-steering-wheel.jpg', alt: 'Steering wheel and instrument panel', caption: 'WSJ 2022 - Driver\'s view', category: 'press' },
  { src: '/images/wsj/wsj-dashboard.jpg', alt: 'Dashboard with MG badge', caption: 'WSJ 2022 - "Wherever it goes, it draws a crowd"', category: 'press' },
  { src: '/images/wsj/wsj-toy-mga.jpg', alt: 'Ken and Melon with toy MGA model', caption: 'WSJ 2022 - Model and the real thing', category: 'press' },
  { src: '/images/wsj/wsj-behind-scenes.jpg', alt: 'Melon during WSJ photoshoot', caption: 'WSJ 2022 - Behind the scenes', category: 'press' },
];

const galleryVideos = [
  { src: '/images/HighRoad.mp4', poster: '/images/HighRoad-thumb.jpg', title: 'Scottish Highlands', caption: '50th Anniversary Trip - Driving the High Road' },
  { src: '/images/CavernClub.mp4', poster: '/images/CavernClub-thumb.jpg', title: 'The Cavern Club', caption: '50th Anniversary Trip - Inside the famous Beatles venue' },
  { src: '/images/Mersey.mp4', poster: '/images/Mersey-thumb.jpg', title: 'Ferry Cross the Mersey', caption: '50th Anniversary Trip - Liverpool waterfront' },
  { src: '/images/Bridge.mp4', poster: '/images/Bridge-thumb.jpg', title: 'Mississippi River Crossing', caption: 'Colorado GT-47 - Historic Cairo Bridge' },
  { src: '/images/RoyalGorgeBridgeOverview.mp4', poster: '/images/RoyalGorgeBridgeOverview-thumb.jpg', title: 'Royal Gorge Bridge', caption: 'Colorado GT-47 - 955 feet above the Arkansas River' },
  { src: '/images/MelonBridge.mp4', poster: '/images/MelonBridge-thumb.jpg', title: 'Melon Crosses the Bridge', caption: 'Colorado GT-47 - Braving the Royal Gorge' },
  { src: '/images/IMG_3287.mov', poster: '/images/IMG_3287-thumb.jpg', title: 'After Swimming with Manatees', caption: 'Manatees 2024 - Melon back on the boat' },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const filteredImages = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-[var(--nav-bg)] mb-4 text-center">
          Photo Gallery
        </h1>
        <p className="text-xl text-center text-[var(--foreground)] opacity-80 mb-8 italic">
          A visual journey through the years
        </p>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {(Object.entries(galleryCategories) as [Category, string][]).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`px-4 py-2 rounded-full transition-colors duration-200 ${
                activeCategory === key
                  ? 'bg-[var(--nav-bg)] text-white'
                  : 'bg-[var(--content-bg)] text-[var(--nav-bg)] hover:bg-[var(--nav-hover)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Image Gallery */}
        <ImageGallery images={filteredImages} columns={3} />

        {/* Video Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-16"
        >
          <h2 className="text-3xl font-bold text-[var(--nav-bg)] mb-8 text-center">
            Videos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {galleryVideos.map((video, index) => (
              <div key={index} className="bg-[var(--content-bg)] rounded-lg p-4 shadow-md">
                <video
                  controls
                  className="w-full rounded-lg"
                  preload="metadata"
                  poster={video.poster}
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
                <h3 className="text-lg font-bold text-[var(--nav-bg)] mt-3">
                  {video.title}
                </h3>
                <p className="text-sm text-[var(--foreground)] opacity-80">
                  {video.caption}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
