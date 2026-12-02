INSERT INTO brands (brand_name) VALUES ('Maison Margelia'), ('Supreme'), ('Rick Owens'), ('Balenciaga'), ('Gucci'), ('Louis Vuitton'), ('Ralph Lauren'), ('Stüssy');

INSERT INTO categories (category_name) VALUES ('Top'), ('Outerwear'), ('Bottoms'), ('Footwear'), ('Accessories'), ('Dresses');

INSERT INTO tags (tag_name) VALUES ('Avant Garde'), ('Streetwear'), ('Luxury'), ('Formal'), ('Minimalistic'), ('Casual');

INSERT INTO items (item_name, brand_id, category_id, colour, gender, price, image_file, alt_text) VALUES
    ('Replica Sneakers', 1, 4, 'White', 'Unisex', 1275, 'Replica_sneakers.webp', 'Clean, iconic white Margellia Gats'),
    ('Future Sneakers', 1, 4, 'White', 'Unisex', 1895, 'Future_sneaker.webp', 'High top full white futuristic shoes'),
    ('Tabi Loafers', 1, 4, 'Black', 'Unisex', 2160, 'Tabi_loafers.webp', 'Black iconic Tabi front loafers'),
    ('Reversible Bomber jacket', 1, 2, 'Black', 'Male', 4540, 'Reversible_bomber_jacket_margellia.webp', 'Reversible classic grey/black bomber jacket'),
    ('Collarless Denim Jacket', 1, 2, 'White', 'Male', 2645, 'Collarless_Denim_Jacket_margiela.webp', 'White Collarless Denim Jacket, with minor distressing and metal hardware'),
    ('Cotton V Neck Top', 1, 1, 'Beige', 'Male', 1585, 'Cotton_vneck_top_margellia.webp', 'Knitted in fine gauge cotton, short sleeve v neck top. Clean minimal with ribbed hems and the iconic white margelia stitching at the back.'), 
    ('Numeric Cotton T Shirt', 1, 1, 'White', 'Male', 1035, 'Numeric_cotton_T_shirt_Margelia.webp', 'washed cotton jersey. A big print repeating the iconic margelia tag across the body'),
    ('Taped Wool Trousers', 1, 3, 'Black', 'Male', 4115, 'Taped_wool_trousers_margelia.webp', 'Virgin wool trousers with transparent tape at the waistband and iconic margelia stiches on the back'),
    ('Margelia x Rimowa 5ac soft XL', 1, 5, 'Unisex', 'Female', 7650, 'Maison_margielaXRimowa_5ac_soft_XL.webp', 'Soft XL in calf leather with a handmade Bianchetto finish. The bag is reimagined in a three-dimensional relief which echoes RIMOWA grooves'),
    ('Check Virgin Wool Bomber Jacket', 1, 2, 'Black', 'Female', 4860, 'Check_virgin_wool_bomber_jacket.webp', 'A lightweight bomber jacket in dark grey checked virgin wool'),
    ('Draped Satin Maxi Dress', 1, 6, 'Black', 'Female', 7180, 'Draped_satin_maxi_dress.webp', 'A floor-length dress in aubergine satin with a high draped neck and long sleeves that are cut in layers'),
    ('Puff-Sleeve Velvet Cowl Maxi Dress', 1, 6, 'Green', 'Female', 10560, 'Puff_sleeve_Velvet_Cowl_Maxi_dress_margelia.webp', 'Floor-length velvet gown with voluminous puff sleeves and a deeply draped cowl neck.'),
    ('Pleated Wool Tailored Trousers', 1, 3, 'Blue', 'Female', 2005, 'Pleated_wool_tailored_trousers.webp', 'Tailored trousers in wool. The silhouette is straight and full from hip to ankle'),

    ('Supreme x Burberry hoodie', 2, 2, 'Grey', 'Unisex', 403.59, 'Supreme_Burberry_hoodie_grey.jpg', 'Its a grey hoodie dawg'),
    ('Supreme washed denim varsity jacket', 2, 2, 'Navy', 'Unisex', 189.21, 'Supreme_washed_denim_varsity_jacket.jpg', 'Denim cool hoodie'),

    ('Hooded Hybrid Leather Blouson Balenciaga', 4, 2, 'Black', 'Male', 6750, 'Hooded_hybrid_leather_blouson_balenci.jpg', 'vest plus jacket black balenciaga'),
    ('Balenciaga Tulip Skirt', 4, 3, 'Blue', 'Female', 2850, 'Tulip_skirt_Balenci.jpg', 'Denim Long skirt'),

    ('Rick Owens Dagger Robe With Cowl', 3, 6, 'Red', 'Female', 4350, 'DAGGER_ROBE_WITH_COWL_Balenci.webp', 'Futuristic red dress'),
    ('Rick Owens MegaParka', 3, 2, 'Green', 'Male', 4265, 'Rick_Megaparka.webp', 'Long Green Parka'),

    ('Jetset GG marmont cystal medium shoulder bag', 5, 5, 'Brown', 'Female', 5950, 'JetsetGGPurse.png', 'Classic Gucci shoulder bag small'),

    ('Neverfull MM', 6, 5, 'Brown', 'Female', 3200, 'NeverFullMM_louisBag.avif', 'Louis classic bag'),
    ('LV reversible long sleeved pullover', 6, 1, 'Black', 'Male', 3700, 'LongsleeveLouis.avif', 'signature reversible long sleeve pullover Louis vutton'),

    ('Classic Fit polo Bear Oxford shirt', 7, 1, 'Blue', 'Male', 329, 'ClassicFitPoloBearOxfordShirt.avif', 'classic oxford shirt ralph'),
    ('42 mm Cowboy polo bear watch', 7, 5, 'Brown', 'Male', 3200, '42mmCowboyPoloBearWatch.avif', 'Classic simple watch with polo bear on the face'),

    ('Stock Link Tee Stussy', 8, 1, 'White', 'Male', 99.95, 'StussyWhiteTee.jpg', 'classic White tee with stussy logo'),
    ('Basic Stussy LS Tee', 8, 1, 'Red', 'Male', 109.95, 'StussySweatshirt.jpg', 'Classic red Stussy Sweatshirt'),
    ('Offshore Jacket Stussy', 8, 2, 'Black', 'Male', 329.95, 'StussyOffshoreJacket.jpg', 'Stussy Black jacket');



INSERT INTO item_tags (item_id, tag_id) VALUES
    (1, 6), (2, 3), (3, 3), (3, 4), (4, 6), (5, 6), (6, 6), (7, 6), (8, 3), (8, 4), (9, 3),
    (10, 6), (11, 4), (12, 4), (13, 6), (14, 6), (15, 6), (16, 1), (17,6), (18, 1), (19, 1),
    (20, 4), (21, 4), (22, 6), (23, 6), (24, 6), (25, 2), (25, 6), (26,2), (26, 6);