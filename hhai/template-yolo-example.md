---
marp: true
theme: yolo
paginate: true
---

<!-- _class: title -->

# YOU ONLY LOGO ONCE

## COMPUTER VISION FOR BRAND RECOGNITION

![bg right:40%](https://images.unsplash.com/photo-1618044733300-9472054094ee?w=600&h=800&fit=crop)

---

# THE TASK:

## DEVELOPMENT OF AUTOMATIC ALGORITHMS ABLE TO <span class="highlight-pink">INDIVIDUATE LOGOS</span>, AND THEIR MAIN <span class="highlight-yellow">FEATURES</span>, IN FREEDA CLIENTS' SOCIAL MEDIA CONTENT

![center](https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=400&fit=crop)

---

<!-- _class: lime -->

# DATA

![bg](https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&h=1080&fit=crop)

---

<!-- _class: columns -->

# DATA PREPROCESSING & UNDERSTANDING

<div>

## 905 TOTAL CONTENTS:
- **11 PUBLISHERS** (VERY UNBALANCED!)
- **6 INDUSTRIES**
- **2 MEDIA TYPES**

![](https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Pie_chart_EP_election_2004_exploded.png/400px-Pie_chart_EP_election_2004_exploded.png)

</div>

<div>

### SOME USEFUL LABELS:
- COLORS
- BRIGHTNESS
- CONTRAST
- IMAGE
- TEXT_PRESENCE
- TEXT_PERCENTAGE

![](https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Bar_Chart.svg/400px-Bar_Chart.svg.png)

</div>

---

<!-- _class: yellow -->

# LOGO CLASSIFICATION

![bg opacity:0.3](https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=1920&h=1080&fit=crop)

---

# LOGO_PRESENCE CLASSIFIER:

- FEATURE_EXTRACT = F <span class="highlight-pink">(FINE-TUNING)</span>
- EFFICIENTNET_V2 <span class="highlight-pink">(CNN FOR IMAGE CLASSIF.)</span>
- OPTIMIZER = <span class="highlight-pink">STOCHASTIC GRADIENT DESCENT</span>
- SCHEDULER = <span class="highlight-pink">STEPLR</span>
- LOSS = <span class="highlight-pink">CROSS ENTROPY</span>

## FIRST TRIAL:
### BEST VALIDATION ACCURACY: <span class="metric">0.84</span>

![center width:600](https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Exponential_Loss.svg/600px-Exponential_Loss.svg.png)

---

<!-- _class: columns-weighted -->

# HYPERPARAMETERS:

<div>

- BATCH_SIZE = 16 → 32 <span class="highlight-pink">(OOM!)</span>
- LEARNING_RATE = 0.001 → <span class="highlight-pink">0.0005</span>
- OPTIMIZER = SGD → <span class="highlight-pink">ADAMW</span>
- SCHEDULER = STEPLR → <span class="highlight-pink">COSINEANNEALINGLR</span>

</div>

<div>

## RESULTS:
### BEST VALIDATION ACCURACY: <span class="metric">0.89</span>
### TEST ACCURACY: <span class="metric">0.86</span>

![](https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Accuracy_and_precision.svg/400px-Accuracy_and_precision.svg.png)

</div>

---

# DATA AUGMENTATION:

![center](https://images.unsplash.com/photo-1527430253228-e93688616381?w=800&h=400&fit=crop)

### TRANSFORMATIONS APPLIED:
- ColorJitter (brightness=0.2, contrast=0.2)
- RandomPerspective (distortion_scale=0.5)
- RandomFixedRotation [0, 90, 180, 270]

---

<!-- _class: cyan -->

# LOGO DETECTION

![bg](https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1920&h=1080&fit=crop)

---

# YOLO DETECTOR:

## BOUNDING BOXES → 1 MODEL FOR ALL LABELS:
### POSITION / SIZE / ORIENTATION

<div class="results-table">

| Model | Version | Precision | Recall | mAP@50 |
|-------|---------|-----------|---------|---------|
| YOLOv7 | Custom | 0.80 | 0.50 | 0.50 |
| YOLOv11 | N | 0.90 | 0.78 | <span class="best-result">0.85</span> |
| YOLOv11 | S | 0.95 | 0.76 | 0.87 |

</div>

![center width:600](https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Detected-with-YOLO--Schreibtisch-mit-Objekten.jpg/600px-Detected-with-YOLO--Schreibtisch-mit-Objekten.jpg)

---

<!-- _class: image-grid -->

# TEST SET RESULTS

![Starbucks logo](https://upload.wikimedia.org/wikipedia/en/thumb/2/24/Starbucks_Corporation_Logo_2011.svg/200px-Starbucks_Corporation_Logo_2011.svg.png)
![McDonald's logo](https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/McDonald%27s_Golden_Arches.svg/200px-McDonald%27s_Golden_Arches.svg.png)
![Apple logo](https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/200px-Apple_logo_black.svg.png)
![Nike logo](https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/200px-Logo_NIKE.svg.png)
![Adidas logo](https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Adidas_Logo.svg/200px-Adidas_Logo.svg.png)
![Pepsi logo](https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Pepsi_logo_2014.svg/200px-Pepsi_logo_2014.svg.png)

---

<!-- _class: full-image -->
<!-- _backgroundImage: url('https://images.unsplash.com/photo-1536240478700-b869070f9279?w=1920&h=1080&fit=crop') -->

# A NEW TEST SET: VIDEO DETECTION!

---

<!-- _class: data-viz -->

# PERFORMANCE METRICS

<div class="columns">
<div>

## PRECISION: <span class="metric">0.90</span>
## RECALL: <span class="metric">0.78</span>

![](https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Precisionrecall.svg/400px-Precisionrecall.svg.png)

</div>
<div>

## MAP@50: <span class="metric">0.85</span>
## MAP@50-95: <span class="metric">0.70</span>

![](https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/ROC_curve.svg/400px-ROC_curve.svg.png)

</div>
</div>

---

# CHALLENGES:

- <span class="huge">FAST</span> SEQUENCES
- PARTIALLY <span class="highlight-pink">COVERED</span> / <span class="highlight-pink">MIRRORED</span> LOGOS
- <span class="highlight-yellow">SMALL / BLURRED / BAD LIGHT</span> CONDITIONS
- ODD <span class="highlight-pink">COLORS / PLACEMENTS / ORIENTATIONS</span>
- A LOT (!) OF DETECTIONS PER IMAGE

![center width:700](https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=700&h=400&fit=crop)

---

# LOGO POSITION CLASSIFIER:

![center](https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/3x3_grid.svg/600px-3x3_grid.svg.png)

### 10 CLASSES:
- UPPER_LEFT, UPPER_CENTER, UPPER_RIGHT
- MID_LEFT, MID_CENTER, MID_RIGHT  
- LOWER_LEFT, LOWER_CENTER, LOWER_RIGHT
- MIXED

---

<!-- _class: columns -->

# REAL WORLD EXAMPLES

<div>

![](https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=500&h=600&fit=crop)

### Detection Results:
- **Brand**: 0.91 confidence
- **Position**: LOWER_RIGHT
- **Type**: OVERLAID

</div>

<div>

![](https://images.unsplash.com/photo-1611262588024-d12430b98920?w=500&h=600&fit=crop)

### Detection Results:
- **Brand**: 0.88 confidence
- **Position**: UPPER_LEFT
- **Type**: INTEGRAL

</div>

---

<!-- _class: title -->

# THANK YOU!

![bg right:50%](https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop)

### Marco Cerri | Andrea Cossu | Marco Podda
#### Master in Big Data & AI - Università di Pisa