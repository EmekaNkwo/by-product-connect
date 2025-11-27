import { PrismaClient, UserRole, ListingStatus, TransactionStatus, QualityStatus, CertificationType } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// US Cities with coordinates for realistic data
const cities = [
    { name: 'Fresno', state: 'CA', lat: 36.7378, lng: -119.7871 },
    { name: 'Bakersfield', state: 'CA', lat: 35.3733, lng: -119.0187 },
    { name: 'Modesto', state: 'CA', lat: 37.6391, lng: -120.9969 },
    { name: 'Stockton', state: 'CA', lat: 37.9577, lng: -121.2908 },
    { name: 'Sacramento', state: 'CA', lat: 38.5816, lng: -121.4944 },
    { name: 'Yakima', state: 'WA', lat: 46.6021, lng: -120.5059 },
    { name: 'Wenatchee', state: 'WA', lat: 47.4235, lng: -120.3103 },
    { name: 'Yuma', state: 'AZ', lat: 32.6927, lng: -114.6277 },
    { name: 'Salinas', state: 'CA', lat: 36.6777, lng: -121.6555 },
    { name: 'Oxnard', state: 'CA', lat: 34.1975, lng: -119.1771 },
    { name: 'Visalia', state: 'CA', lat: 36.3302, lng: -119.2921 },
    { name: 'Merced', state: 'CA', lat: 37.3022, lng: -120.4830 },
    { name: 'Porterville', state: 'CA', lat: 36.0652, lng: -119.0168 },
    { name: 'Hanford', state: 'CA', lat: 36.3275, lng: -119.6457 },
    { name: 'Tulare', state: 'CA', lat: 36.2077, lng: -119.3473 },
    { name: 'Madera', state: 'CA', lat: 36.9613, lng: -120.0607 },
    { name: 'Reedley', state: 'CA', lat: 36.5964, lng: -119.4501 },
    { name: 'Selma', state: 'CA', lat: 36.5708, lng: -119.6121 },
    { name: 'Dinuba', state: 'CA', lat: 36.5433, lng: -119.3871 },
    { name: 'Sanger', state: 'CA', lat: 36.7080, lng: -119.5560 },
];

const processorCompanies = [
    { name: 'Golden Valley Juice Co.', type: 'Juice Processing', description: 'Premium citrus and stone fruit juice production' },
    { name: 'Pacific Brewing Industries', type: 'Brewery', description: 'Craft beer and beverage production' },
    { name: 'Central Valley Grain Mill', type: 'Grain Processing', description: 'Wheat, corn, and barley milling operations' },
    { name: 'Sunshine Fruit Packers', type: 'Fruit Processing', description: 'Fresh fruit packing and processing facility' },
    { name: 'Valley Wine Estates', type: 'Winery', description: 'Premium wine production from local vineyards' },
    { name: 'Pacific Olive Oil Co.', type: 'Oil Processing', description: 'Cold-pressed olive oil production' },
    { name: 'Coastal Cannery Inc.', type: 'Canning', description: 'Vegetable and fruit canning operations' },
    { name: 'Mountain Dairy Processing', type: 'Dairy', description: 'Cheese and dairy product manufacturing' },
    { name: 'Desert Date Processing', type: 'Date Processing', description: 'Date fruit processing and packaging' },
    { name: 'River Valley Nut Co.', type: 'Nut Processing', description: 'Almond, walnut, and pistachio processing' },
    { name: 'Highland Apple Processors', type: 'Fruit Processing', description: 'Apple juice and cider production' },
    { name: 'Golden State Tomato Co.', type: 'Tomato Processing', description: 'Tomato paste and sauce manufacturing' },
    { name: 'Pacific Rice Mill', type: 'Rice Processing', description: 'Rice milling and processing facility' },
    { name: 'Valley Corn Processors', type: 'Corn Processing', description: 'Corn syrup and starch production' },
    { name: 'Coastal Berry Farms Processing', type: 'Berry Processing', description: 'Strawberry and blueberry processing' },
    { name: 'Mountain Honey Processors', type: 'Honey Processing', description: 'Honey extraction and bottling' },
    { name: 'Desert Citrus Packers', type: 'Citrus Processing', description: 'Orange and lemon processing facility' },
    { name: 'River Valley Soy Processing', type: 'Soy Processing', description: 'Soybean oil and meal production' },
    { name: 'Highland Vegetable Processors', type: 'Vegetable Processing', description: 'Frozen vegetable processing' },
    { name: 'Golden State Coffee Roasters', type: 'Coffee Processing', description: 'Coffee roasting and processing' },
    { name: 'Pacific Spice Processors', type: 'Spice Processing', description: 'Spice grinding and packaging' },
];

const buyerCompanies = [
    { name: 'GreenFeed Animal Nutrition', type: 'Animal Feed', description: 'Premium animal feed manufacturing from agricultural by-products' },
    { name: 'BioFuel Solutions Inc.', type: 'Biofuel', description: 'Biofuel production from organic waste materials' },
    { name: 'EarthCompost Organics', type: 'Composting', description: 'Large-scale composting facility for organic waste' },
    { name: 'NutriFeed Industries', type: 'Animal Feed', description: 'Specialized feed production for livestock' },
    { name: 'EcoEnergy Biofuels', type: 'Biofuel', description: 'Renewable energy from agricultural waste' },
    { name: 'Sustainable Soil Solutions', type: 'Composting', description: 'Organic compost and soil amendment production' },
    { name: 'Premium Pet Foods Co.', type: 'Animal Feed', description: 'Pet food manufacturing using by-products' },
    { name: 'AgriWaste BioEnergy', type: 'Biofuel', description: 'Biogas and biofuel production facility' },
    { name: 'Organic Compost Collective', type: 'Composting', description: 'Community composting and organic waste processing' },
    { name: 'FarmFresh Feed Mills', type: 'Animal Feed', description: 'Regional feed mill serving local farms' },
    { name: 'GreenPower Biofuels', type: 'Biofuel', description: 'Advanced biofuel production technology' },
    { name: 'Nature\'s Compost Works', type: 'Composting', description: 'Commercial composting operations' },
    { name: 'AquaFeed Specialists', type: 'Animal Feed', description: 'Aquaculture feed production' },
    { name: 'Renewable Resources BioEnergy', type: 'Biofuel', description: 'Waste-to-energy conversion facility' },
    { name: 'Urban Compost Initiative', type: 'Composting', description: 'Urban composting and waste diversion program' },
];

const byProductCategories = [
    { category: 'Fruit Pulp', subCategories: ['Citrus Pulp', 'Apple Pomace', 'Berry Pulp', 'Stone Fruit Pulp'] },
    { category: 'Grain Residue', subCategories: ['Wheat Bran', 'Corn Residue', 'Rice Hulls', 'Barley Spent Grain'] },
    { category: 'Brewery Waste', subCategories: ['Spent Grain', 'Yeast Sludge', 'Hop Residue'] },
    { category: 'Juice Waste', subCategories: ['Citrus Peel', 'Pomace', 'Seed Residue'] },
    { category: 'Oil Processing Waste', subCategories: ['Olive Pomace', 'Seed Cake', 'Oil Press Residue'] },
    { category: 'Dairy By-Products', subCategories: ['Whey', 'Cheese Whey', 'Milk Residue'] },
    { category: 'Vegetable Waste', subCategories: ['Tomato Pomace', 'Vegetable Pulp', 'Peel Residue'] },
    { category: 'Nut Processing Waste', subCategories: ['Nut Shells', 'Nut Meal', 'Processing Residue'] },
];

function getRandomElement<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
}

function getRandomElements<T>(array: T[], count: number): T[] {
    const shuffled = [...array].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

function randomFloat(min: number, max: number): number {
    return Math.random() * (max - min) + min;
}

function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function main() {
    console.log('🌱 Starting seed...');

    // Clear existing data
    await prisma.sustainabilityMetric.deleteMany();
    await prisma.qualityCheck.deleteMany();
    await prisma.logistics.deleteMany();
    await prisma.transaction.deleteMany();
    await prisma.match.deleteMany();
    await prisma.listing.deleteMany();
    await prisma.certification.deleteMany();
    await prisma.user.deleteMany();

    console.log('✅ Cleared existing data');

    // Create Processors
    const processors = [];
    const passwordHash = await bcrypt.hash('password123', 10);

    for (let i = 0; i < processorCompanies.length; i++) {
        const company = processorCompanies[i];
        const city = cities[i % cities.length];
        const processor = await prisma.user.create({
            data: {
                email: `${company.name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
                passwordHash,
                companyName: company.name,
                role: UserRole.PROCESSOR,
                phone: `+1-555-${String(Math.floor(Math.random() * 9000) + 1000)}`,
                address: `${randomInt(100, 9999)} ${getRandomElement(['Main', 'Industrial', 'Processing', 'Factory'])} St`,
                city: city.name,
                state: city.state,
                zipCode: String(randomInt(90000, 99999)),
                country: 'USA',
                latitude: city.lat + randomFloat(-0.1, 0.1),
                longitude: city.lng + randomFloat(-0.1, 0.1),
                website: `https://www.${company.name.toLowerCase().replace(/\s+/g, '')}.com`,
                description: company.description,
            },
        });
        processors.push(processor);
    }

    console.log(`✅ Created ${processors.length} processors`);

    // Create Buyers
    const buyers = [];
    for (let i = 0; i < buyerCompanies.length; i++) {
        const company = buyerCompanies[i];
        const city = cities[(i + 10) % cities.length];
        const buyer = await prisma.user.create({
            data: {
                email: `${company.name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
                passwordHash,
                companyName: company.name,
                role: UserRole.BUYER,
                phone: `+1-555-${String(Math.floor(Math.random() * 9000) + 1000)}`,
                address: `${randomInt(100, 9999)} ${getRandomElement(['Industrial', 'Business', 'Commercial', 'Park'])} Blvd`,
                city: city.name,
                state: city.state,
                zipCode: String(randomInt(90000, 99999)),
                country: 'USA',
                latitude: city.lat + randomFloat(-0.15, 0.15),
                longitude: city.lng + randomFloat(-0.15, 0.15),
                website: `https://www.${company.name.toLowerCase().replace(/\s+/g, '')}.com`,
                description: company.description,
            },
        });
        buyers.push(buyer);
    }

    console.log(`✅ Created ${buyers.length} buyers`);

    // Create Certifications
    const certificationTypes = Object.values(CertificationType);
    for (const user of [...processors, ...buyers]) {
        const certCount = randomInt(1, 3);
        const userCerts = getRandomElements(certificationTypes, certCount);
        for (const certType of userCerts) {
            await prisma.certification.create({
                data: {
                    userId: user.id,
                    type: certType,
                    issuer: getRandomElement(['USDA', 'Organic Certifiers', 'Quality Assurance International', 'CCOF']),
                    certificateNumber: `CERT-${randomInt(100000, 999999)}`,
                    issueDate: new Date(Date.now() - randomInt(30, 365) * 24 * 60 * 60 * 1000),
                    expiryDate: new Date(Date.now() + randomInt(180, 730) * 24 * 60 * 60 * 1000),
                    isActive: true,
                },
            });
        }
    }

    console.log('✅ Created certifications');

    // Create Listings (50+)
    const listings = [];
    const collectionDaysOptions = [
        ['Monday', 'Wednesday', 'Friday'],
        ['Tuesday', 'Thursday'],
        ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        ['Monday', 'Friday'],
    ];

    for (let i = 0; i < 55; i++) {
        const processor = getRandomElement(processors);
        const categoryData = getRandomElement(byProductCategories);
        const subCategory = getRandomElement(categoryData.subCategories);
        const city = getRandomElement(cities);

        const quantity = randomFloat(5, 500);
        const pricePerUnit = randomFloat(20, 200);

        const listing = await prisma.listing.create({
            data: {
                processorId: processor.id,
                title: `${subCategory} - ${categoryData.category}`,
                description: `High-quality ${subCategory.toLowerCase()} available from ${processor.companyName}. Suitable for animal feed, composting, or biofuel production.`,
                category: categoryData.category,
                subCategory,
                quantity,
                unit: 'tons',
                pricePerUnit,
                currency: 'USD',
                status: getRandomElement([ListingStatus.ACTIVE, ListingStatus.ACTIVE, ListingStatus.ACTIVE, ListingStatus.PENDING]),
                moistureContent: randomFloat(5, 85),
                proteinContent: categoryData.category.includes('Grain') || categoryData.category.includes('Brewery') ? randomFloat(8, 25) : randomFloat(2, 15),
                fiberContent: randomFloat(5, 40),
                fatContent: randomFloat(1, 15),
                ashContent: randomFloat(2, 10),
                phLevel: randomFloat(3.5, 7.5),
                shelfLife: randomInt(7, 90),
                pickupAddress: `${randomInt(100, 9999)} ${getRandomElement(['Industrial', 'Processing', 'Factory'])} Way`,
                pickupCity: city.name,
                pickupState: city.state,
                pickupZipCode: String(randomInt(90000, 99999)),
                pickupLatitude: city.lat + randomFloat(-0.1, 0.1),
                pickupLongitude: city.lng + randomFloat(-0.1, 0.1),
                availableFrom: new Date(),
                availableUntil: new Date(Date.now() + randomInt(7, 60) * 24 * 60 * 60 * 1000),
                collectionDays: getRandomElement(collectionDaysOptions),
                requiresCertification: Math.random() > 0.6,
                certifications: getRandomElements(certificationTypes, randomInt(0, 2)),
            },
        });
        listings.push(listing);
    }

    console.log(`✅ Created ${listings.length} listings`);

    // Create Matches
    const matches = [];
    for (const listing of listings.slice(0, 40)) {
        const potentialBuyers = getRandomElements(buyers, randomInt(2, 5));
        for (const buyer of potentialBuyers) {
            // Calculate distance (simplified)
            const distance = listing.pickupLatitude && listing.pickupLongitude && buyer.latitude && buyer.longitude
                ? Math.sqrt(
                    Math.pow((listing.pickupLatitude - buyer.latitude) * 111, 2) +
                    Math.pow((listing.pickupLongitude - buyer.longitude) * 111, 2)
                )
                : randomFloat(10, 500);

            const compatibilityScore = randomFloat(60, 95);
            const proximityScore = distance < 50 ? randomFloat(80, 100) : distance < 150 ? randomFloat(60, 80) : randomFloat(40, 60);
            const volumeScore = randomFloat(70, 95);
            const timingScore = randomFloat(65, 90);
            const qualityScore = randomFloat(75, 95);
            const overallScore = (compatibilityScore * 0.3 + proximityScore * 0.25 + volumeScore * 0.2 + timingScore * 0.15 + qualityScore * 0.1);

            const match = await prisma.match.create({
                data: {
                    listingId: listing.id,
                    buyerId: buyer.id,
                    compatibilityScore,
                    proximityScore,
                    volumeScore,
                    timingScore,
                    qualityScore,
                    overallScore,
                    distance,
                    estimatedCost: distance * randomFloat(1.5, 3.0),
                    notes: `Strong match based on ${buyer.companyName}'s requirements and ${listing.title} specifications.`,
                    isAccepted: Math.random() > 0.7,
                },
            });
            matches.push(match);
        }
    }

    console.log(`✅ Created ${matches.length} matches`);

    // Create Transactions
    const transactions = [];
    const transactionStatuses = Object.values(TransactionStatus);

    for (let i = 0; i < 30; i++) {
        const listing = getRandomElement(listings);
        const buyer = getRandomElement(buyers);
        const match = matches.find(m => m.listingId === listing.id && m.buyerId === buyer.id);
        const quantity = randomFloat(1, Math.min(listing.quantity, 100));
        const unitPrice = listing.pricePerUnit;
        const totalPrice = quantity * unitPrice;

        const status = getRandomElement(transactionStatuses);
        const pickupDate = new Date(Date.now() + randomInt(-30, 30) * 24 * 60 * 60 * 1000);
        const deliveryDate = status === TransactionStatus.DELIVERED || status === TransactionStatus.COMPLETED
            ? new Date(pickupDate.getTime() + randomInt(1, 5) * 24 * 60 * 60 * 1000)
            : null;

        const transaction = await prisma.transaction.create({
            data: {
                listingId: listing.id,
                matchId: match?.id,
                processorId: listing.processorId,
                buyerId: buyer.id,
                quantity,
                unitPrice,
                totalPrice,
                status,
                pickupDate: status !== TransactionStatus.PENDING ? pickupDate : null,
                deliveryDate,
                transportMethod: getRandomElement(['Truck', 'Truck', 'Truck', 'Rail', 'Barge']),
                routeDistance: match?.distance || randomFloat(50, 300),
                transportCost: (match?.estimatedCost || randomFloat(100, 1000)) * (quantity / 10),
                paymentStatus: status === TransactionStatus.COMPLETED ? 'PAID' : status === TransactionStatus.DELIVERED ? (Math.random() > 0.3 ? 'PAID' : 'PENDING') : 'PENDING',
                paymentDate: status === TransactionStatus.COMPLETED && Math.random() > 0.3 ? deliveryDate : null,
                paymentMethod: status === TransactionStatus.COMPLETED ? getRandomElement(['Wire Transfer', 'ACH', 'Check']) : null,
                notes: `Transaction for ${quantity} tons of ${listing.title}`,
            },
        });
        transactions.push(transaction);
    }

    console.log(`✅ Created ${transactions.length} transactions`);

    // Create Logistics
    for (const transaction of transactions.filter(t => t.status !== TransactionStatus.PENDING && t.status !== TransactionStatus.CANCELLED)) {
        await prisma.logistics.create({
            data: {
                transactionId: transaction.id,
                routeId: `ROUTE-${randomInt(1000, 9999)}`,
                driverName: `${getRandomElement(['John', 'Maria', 'Robert', 'Lisa', 'Michael', 'Sarah'])} ${getRandomElement(['Smith', 'Johnson', 'Williams', 'Brown', 'Jones'])}`,
                vehicleType: getRandomElement(['Semi-Truck', 'Flatbed Truck', 'Refrigerated Truck', 'Tanker Truck']),
                vehicleNumber: `${getRandomElement(['CA', 'WA', 'AZ', 'OR'])}-${randomInt(10000, 99999)}`,
                startLocation: `${getRandomElement(cities).name}, ${getRandomElement(cities).state}`,
                endLocation: `${getRandomElement(cities).name}, ${getRandomElement(cities).state}`,
                startLatitude: randomFloat(35, 38),
                startLongitude: randomFloat(-121, -119),
                endLatitude: randomFloat(35, 38),
                endLongitude: randomFloat(-121, -119),
                distance: transaction.routeDistance || randomFloat(50, 300),
                estimatedDuration: (transaction.routeDistance || 100) / 60, // hours
                actualStartTime: transaction.pickupDate || null,
                actualEndTime: transaction.deliveryDate || null,
                status: transaction.status === TransactionStatus.COMPLETED ? 'COMPLETED' : transaction.status === TransactionStatus.IN_TRANSIT ? 'IN_TRANSIT' : 'PLANNED',
                cost: transaction.transportCost || null,
                notes: `Logistics coordination for transaction ${transaction.id}`,
            },
        });
    }

    console.log('✅ Created logistics records');

    // Create Quality Checks
    for (const transaction of transactions.filter(t => t.status !== TransactionStatus.PENDING && t.status !== TransactionStatus.CANCELLED)) {
        const checker = getRandomElement([...processors, ...buyers]);
        const status = getRandomElement([QualityStatus.APPROVED, QualityStatus.APPROVED, QualityStatus.APPROVED, QualityStatus.PENDING, QualityStatus.REJECTED]);

        await prisma.qualityCheck.create({
            data: {
                transactionId: transaction.id,
                checkedBy: checker.id,
                status,
                testDate: transaction.pickupDate ? new Date(transaction.pickupDate.getTime() + randomInt(0, 2) * 24 * 60 * 60 * 1000) : null,
                moistureContent: randomFloat(5, 85),
                proteinContent: randomFloat(5, 25),
                fiberContent: randomFloat(5, 40),
                fatContent: randomFloat(1, 15),
                phLevel: randomFloat(3.5, 7.5),
                contaminants: status === QualityStatus.REJECTED ? JSON.stringify(['High moisture', 'Mold detected']) : null,
                certificationMet: status === QualityStatus.APPROVED,
                notes: status === QualityStatus.APPROVED ? 'Quality check passed. Product meets specifications.' : status === QualityStatus.REJECTED ? 'Quality check failed. Product does not meet required standards.' : 'Quality check pending.',
                attachments: [],
            },
        });
    }

    console.log('✅ Created quality checks');

    // Create Sustainability Metrics
    const metricTypes = ['WASTE_DIVERTED', 'CARBON_REDUCED', 'WATER_SAVED'];
    const periods = ['DAILY', 'WEEKLY', 'MONTHLY', 'YEARLY'];

    // Transaction-based metrics
    for (const transaction of transactions.filter(t => t.status === TransactionStatus.COMPLETED)) {
        await prisma.sustainabilityMetric.create({
            data: {
                transactionId: transaction.id,
                metricType: 'WASTE_DIVERTED',
                value: transaction.quantity,
                unit: 'tons',
                period: 'MONTHLY',
                periodDate: transaction.deliveryDate || transaction.createdAt,
                notes: `Waste diverted through transaction ${transaction.id}`,
            },
        });

        await prisma.sustainabilityMetric.create({
            data: {
                transactionId: transaction.id,
                metricType: 'CARBON_REDUCED',
                value: transaction.quantity * randomFloat(0.5, 2.0), // tons CO2 equivalent
                unit: 'kg CO2',
                period: 'MONTHLY',
                periodDate: transaction.deliveryDate || transaction.createdAt,
                notes: `Carbon emissions reduced through waste diversion`,
            },
        });
    }

    // User-based aggregated metrics
    for (const user of [...processors, ...buyers]) {
        for (let i = 0; i < 12; i++) {
            const period = getRandomElement(periods);
            const metricType = getRandomElement(metricTypes);

            await prisma.sustainabilityMetric.create({
                data: {
                    userId: user.id,
                    metricType,
                    value: randomFloat(10, 500),
                    unit: metricType === 'WASTE_DIVERTED' ? 'tons' : metricType === 'CARBON_REDUCED' ? 'kg CO2' : 'liters',
                    period,
                    periodDate: new Date(Date.now() - i * 30 * 24 * 60 * 60 * 1000),
                    notes: `${period} ${metricType.toLowerCase()} metric for ${user.companyName}`,
                },
            });
        }
    }

    console.log('✅ Created sustainability metrics');

    console.log('🎉 Seed completed successfully!');
}

main()
    .catch((e) => {
        console.error('❌ Error seeding database:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

