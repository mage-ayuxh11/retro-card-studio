(function (root) {
  'use strict';

  const THEMES = {
    'pastel-gingham': {
      id: 'pastel-gingham',
      name: 'Pastel Gingham',
      swatch: ['#FFF6F8', '#F6C6D4', '#C44D6B'],
      isDark: false,
      desktopBg: '#FFF7F9',
      wallpaperCss: [
        'linear-gradient(90deg, rgba(244, 188, 204, 0.34) 50%, transparent 50%)',
        'linear-gradient(0deg, rgba(244, 188, 204, 0.34) 50%, transparent 50%)'
      ].join(', '),
      wallpaperSize: '36px 36px',
      windowBg: '#FFFDFD',
      chromeBg: '#F9E8EE',
      chromeHighlight: '#FFFFFF',
      chromeShadow: '#D7B3C0',
      titleActiveBg: '#C44D6B',
      titleActiveInk: '#FFFFFF',
      titleInactiveBg: '#E7D1D9',
      titleInactiveInk: '#593C47',
      border: '#4A2B36',
      ink: '#311D25',
      mutedInk: '#73535F',
      accent: '#C44D6B',
      accentInk: '#FFFFFF',
      accentSoft: '#FDE7EE',
      paperBg: '#FFFDF9',
      paperInk: '#352229',
      paperRule: '#EAD9DF',
      paperMargin: '#ED9FB3',
      stickyBg: '#FFF3A8',
      stickyTape: 'rgba(244, 188, 204, 0.78)',
      stickyInk: '#4B3A10',
      widgetBg: '#FFF5F8',
      polaroidBg: '#FFFFFF',
      polaroidInk: '#3B2830',
      tapeColor: 'rgba(255, 224, 178, 0.82)',
      selectionBg: '#F9D6E0',
      stereoBg: '#EFE6EA',
      stereoFace: '#231A20',
      ledColor: '#FF85A6',
      balloonColors: ['#F27D9B', '#FFD166', '#83D4A5', '#8AB6F9', '#F497DA']
    },
    'warm-cream': {
      id: 'warm-cream',
      name: 'Warm Cream',
      swatch: ['#FAF3E8', '#E6D2B5', '#B85D3B'],
      isDark: false,
      desktopBg: '#FAF3E8',
      wallpaperCss: [
        'linear-gradient(90deg, rgba(217, 193, 160, 0.32) 50%, transparent 50%)',
        'linear-gradient(0deg, rgba(217, 193, 160, 0.32) 50%, transparent 50%)'
      ].join(', '),
      wallpaperSize: '34px 34px',
      windowBg: '#FFFDF7',
      chromeBg: '#F1E5D3',
      chromeHighlight: '#FFFDF9',
      chromeShadow: '#CEBA9F',
      titleActiveBg: '#B85D3B',
      titleActiveInk: '#FFFDF9',
      titleInactiveBg: '#E1D2BD',
      titleInactiveInk: '#594436',
      border: '#422C1F',
      ink: '#2F2017',
      mutedInk: '#6E5647',
      accent: '#B85D3B',
      accentInk: '#FFFDF9',
      accentSoft: '#F9E8DF',
      paperBg: '#FFFDF6',
      paperInk: '#33241B',
      paperRule: '#E8DAC6',
      paperMargin: '#DF9B7D',
      stickyBg: '#FFEBA1',
      stickyTape: 'rgba(225, 194, 148, 0.82)',
      stickyInk: '#473311',
      widgetBg: '#FAF0E1',
      polaroidBg: '#FFFFFF',
      polaroidInk: '#38271D',
      tapeColor: 'rgba(229, 200, 156, 0.85)',
      selectionBg: '#F0D9C6',
      stereoBg: '#EDE2D3',
      stereoFace: '#251C16',
      ledColor: '#F59F67',
      balloonColors: ['#D96B43', '#F2C14E', '#7DB890', '#E5989B', '#7AA6C2']
    },
    'sage-matcha': {
      id: 'sage-matcha',
      name: 'Sage Matcha',
      swatch: ['#F0F5EE', '#C8DBC2', '#4C7553'],
      isDark: false,
      desktopBg: '#F1F6EE',
      wallpaperCss: [
        'linear-gradient(90deg, rgba(167, 198, 158, 0.32) 50%, transparent 50%)',
        'linear-gradient(0deg, rgba(167, 198, 158, 0.32) 50%, transparent 50%)'
      ].join(', '),
      wallpaperSize: '36px 36px',
      windowBg: '#FCFDFB',
      chromeBg: '#E3EDDF',
      chromeHighlight: '#FFFFFF',
      chromeShadow: '#BACBB4',
      titleActiveBg: '#4C7553',
      titleActiveInk: '#FFFFFF',
      titleInactiveBg: '#D4E1CF',
      titleInactiveInk: '#3B503E',
      border: '#263A2A',
      ink: '#1E2F21',
      mutedInk: '#546C58',
      accent: '#4C7553',
      accentInk: '#FFFFFF',
      accentSoft: '#E4F0E0',
      paperBg: '#FDFEFB',
      paperInk: '#223325',
      paperRule: '#D7E3D2',
      paperMargin: '#DD9A7B',
      stickyBg: '#F8F0AC',
      stickyTape: 'rgba(181, 206, 172, 0.82)',
      stickyInk: '#363C17',
      widgetBg: '#EDF4EA',
      polaroidBg: '#FFFFFF',
      polaroidInk: '#293B2C',
      tapeColor: 'rgba(195, 215, 187, 0.82)',
      selectionBg: '#D1E4CB',
      stereoBg: '#DCE7D8',
      stereoFace: '#1B271D',
      ledColor: '#8AE39B',
      balloonColors: ['#5FA876', '#F4C95D', '#EB8A73', '#84B6D9', '#B9DF9C']
    },
    'midnight-starlight': {
      id: 'midnight-starlight',
      name: 'Midnight Starlight',
      swatch: ['#151A30', '#5B65A8', '#F2C96B'],
      isDark: true,
      desktopBg: '#151A30',
      wallpaperCss: [
        'radial-gradient(circle at 18px 18px, rgba(242, 201, 107, 0.55) 1.5px, transparent 1.7px)',
        'radial-gradient(circle at 54px 44px, rgba(201, 210, 255, 0.45) 1.2px, transparent 1.4px)',
        'linear-gradient(90deg, rgba(64, 75, 128, 0.24) 1px, transparent 1px)',
        'linear-gradient(0deg, rgba(64, 75, 128, 0.24) 1px, transparent 1px)'
      ].join(', '),
      wallpaperSize: '72px 72px, 72px 72px, 36px 36px, 36px 36px',
      windowBg: '#1E2544',
      chromeBg: '#283158',
      chromeHighlight: '#47548F',
      chromeShadow: '#111529',
      titleActiveBg: '#5B65A8',
      titleActiveInk: '#FFFFFF',
      titleInactiveBg: '#323B68',
      titleInactiveInk: '#C4CCF2',
      border: '#9AA6DE',
      ink: '#EEF1FF',
      mutedInk: '#B8C1E8',
      accent: '#F2C96B',
      accentInk: '#1A1E36',
      accentSoft: '#2E3866',
      paperBg: '#242D52',
      paperInk: '#F3F5FF',
      paperRule: '#374272',
      paperMargin: '#E28CA3',
      stickyBg: '#F6E594',
      stickyTape: 'rgba(154, 166, 222, 0.78)',
      stickyInk: '#2F2609',
      widgetBg: '#232B4F',
      polaroidBg: '#F7F5EE',
      polaroidInk: '#242840',
      tapeColor: 'rgba(182, 193, 247, 0.78)',
      selectionBg: '#46518C',
      stereoBg: '#272F54',
      stereoFace: '#101426',
      ledColor: '#F2C96B',
      balloonColors: ['#F2C96B', '#8894F7', '#F289A7', '#7CE0C3', '#C9B2FF']
    }
  };

  const OCCASIONS = {
    birthday: {
      id: 'birthday',
      label: 'Birthday',
      editionLabel: 'BIRTHDAY EDITION',
      appName: 'cake.exe',
      appTitle: 'Birthday Cake & Wish',
      celebrationHeading: 'Make a Birthday Wish, {{name}}!',
      buttonLabel: 'Blow Out Candles',
      relightLabel: 'Relight Candles',
      defaultSteps: {
        step1: 'Make a wish, {{name}}, and blow out the candles!',
        step2: 'Happy Birthday, {{name}}! Let the celebration begin!',
        step3: 'Now sit back and enjoy some of our favorite snapshots, {{name}}.',
        step4: 'I wrote a little birthday letter just for you, {{name}}.',
        step5: 'Tap the compliment jar to read why you are awesome, {{name}}!',
        step6: 'Claim your redeemable birthday coupons inside wishlist.doc!',
        step7: 'Here is a time capsule message for next year, {{name}}.',
        step8: 'One last secret surprise from your {{relation}}, {{sender}}!'
      },
      defaultFortunes: [
        'Lucky Birthday Forecast for {{name}}: Extra cake & zero Monday blues!',
        'Inside Joke Pass: Good for 1 uncontrollable laugh with {{sender}}.',
        'Starlight Bonus: Everything {{name}} wishes for today gets priority shipping!'
      ]
    },
    'best-friend': {
      id: 'best-friend',
      label: 'Best Friend / Appreciation',
      editionLabel: 'BESTIE EDITION',
      appName: 'cake.exe',
      appTitle: 'Appreciation Candles & Wish',
      celebrationHeading: 'Celebrate You, {{name}}!',
      buttonLabel: 'Blow Out Celebration Candles',
      relightLabel: 'Relight Candles',
      defaultSteps: {
        step1: 'Make a wish, {{name}}, and blow out the celebration candles!',
        step2: 'Cheers to my favorite {{relation}}, {{name}}!',
        step3: 'Here is a slideshow of memories that always make me smile.',
        step4: 'A small appreciation letter waiting for you in read_me.txt.',
        step5: 'Pull a note from the compliment jar whenever you need a boost!',
        step6: 'Redeem any appreciation coupon you want in wishlist.doc.',
        step7: 'Check out our little time capsule note for next year!',
        step8: 'One final secret wish from {{sender}}!'
      },
      defaultFortunes: [
        'Bestie Fortune: {{name}} is officially undefeated at brightening rooms.',
        'Golden Ticket: Redeemable for emergency snacks with {{sender}}.',
        'Cosmic Fact: Being your {{relation}} is top-tier luck!'
      ]
    },
    anniversary: {
      id: 'anniversary',
      label: 'Anniversary',
      editionLabel: 'ANNIVERSARY EDITION',
      appName: 'cake.exe',
      appTitle: 'Anniversary Celebration',
      celebrationHeading: 'Happy Anniversary, {{name}}!',
      buttonLabel: 'Blow Out Anniversary Candles',
      relightLabel: 'Relight Candles',
      defaultSteps: {
        step1: 'Make a wish for us, {{name}}, and blow out the candles!',
        step2: 'Happy Anniversary, {{name}}! Here is to every moment ahead.',
        step3: 'Rewinding through our favorite snapshots together.',
        step4: 'A handwritten note for my favorite {{relation}}.',
        step5: 'Pull a sweet note from the compliment jar in reasons.exe!',
        step6: 'Pick your favorite date coupons inside wishlist.doc.',
        step7: 'A time capsule message saved for our next year together.',
        step8: 'A secret keepsake wish waiting for you from {{sender}}.'
      },
      defaultFortunes: [
        'Milestone Fortune: Many more cozy mornings ahead for {{name}} & {{sender}}!',
        'Sweet Luck: Your next adventure together will be unforgettable.',
        'Heart Ticket: Still my favorite {{relation}} in every timeline.'
      ]
    },
    congrats: {
      id: 'congrats',
      label: 'Congrats',
      editionLabel: 'VICTORY EDITION',
      appName: 'cake.exe',
      appTitle: 'Victory Cake & Wish',
      celebrationHeading: 'You Did It, {{name}}!',
      buttonLabel: 'Blow Out Victory Candles',
      relightLabel: 'Relight Candles',
      defaultSteps: {
        step1: 'Make a victory wish, {{name}}, and blow out the candles!',
        step2: 'Huge congratulations, {{name}}!! Time to celebrate!',
        step3: 'Look back at how far you have come in this slideshow.',
        step4: 'I wrote down how proud I am of you in read_me.txt.',
        step5: 'Grab a boost from the compliment jar in reasons.exe!',
        step6: 'Claim your victory treat coupons inside wishlist.doc!',
        step7: 'Peek at your time capsule note for next year.',
        step8: 'One last secret message from {{sender}}!'
      },
      defaultFortunes: [
        'Victory Fortune: {{name}} is on an unstoppable streak this year!',
        'Gold Medal Pass: Celebratory treats are officially on {{sender}}.',
        'Future Headline: "{{name}} crushes the next big dream too!"'
      ]
    }
  };

  const TONE_PRESETS = {
    goofy: {
      birthday: {
        splashEyebrow: 'HIGHLY SUSPICIOUS PACKAGE FOR {{name}}',
        splashSub: 'Assembled at 3 AM by {{sender}} (allegedly your {{relation}}) on 2% battery & pure audacity.',
        splashBtn: 'Open (No Viruses, Trust Me Bro)',
        splashAudioNote: '1-tap starts soundtrack + Old Radio Filter (headphones on so nobody judges our taste)',
        headline: 'Happy Birthday, {{name}}! (Survived Another Orbit)',
        mainLetter: 'Dear {{name}},\n\nCongrats on surviving another full orbit around the sun without getting arrested or making terrible 2 AM decisions. Since a plain \'hbd\' text is medically unhealthy for best friends, I engineered this 100% bug-free* desktop (*legally unverified).\n\nThanks for putting up with my 3 AM brainrot, laughing at dumb stuff, and actually being one of the realest humans I know. Okay, emotional quota maxed out—go pop the balloons and definitely do NOT peel the secret sticky note.\n\n— {{sender}}',
        stickyNote: 'Birthday Rule #1 for {{name}}: Calories don\'t count today. Also do NOT touch the other yellow sticky note.',
        secretWish: 'Okay, jokes off for 3 seconds: wishing {{name}} a year of absurdly good luck, zero fake people, great food, and everything you\'ve been quietly hoping for.',
        timeCapsule: 'Dear Future {{name}}: Hope you\'re rich, well-rested, and still tolerating {{sender}} as your {{relation}}. If not, refund period expired last Tuesday.',
        statusStat: 'Shared braincells: 1 (and {{name}} misplaced it)',
        stepMessages: {
          step1: 'Quick, {{name}}! Blow out the candles before the virtual fire alarm goes off.',
          step2: 'BOOM. Officially 1 year older, 0 years wiser. Tap the ceiling balloons to pop \'em!',
          step3: 'Loading photographic proof that we occasionally touch grass...',
          step4: 'Brace yourself: {{sender}} attempted actual feelings inside read_me.txt.',
          step5: 'Emergency ego boost! Tap the jar for legally mandated compliments.',
          step6: 'Free stuff alert! Stamp these coupons before {{sender}} claims they expired.',
          step7: 'A note for Future {{name}} (assuming you remember where you saved this file).',
          step8: 'Final boss unlocked! Secret wish + meet the questionable Emgineer.'
        },
        reasons: [
          '{{name}} somehow survives my weirdest 3 AM ideas without hitting block.',
          'Your laugh is so contagious it\'s basically a public safety hazard.',
          '10/10 taste in friends (obviously, look who built this).',
          'You\'re the only person I\'d consider sharing my last fry with. Consider. Don\'t push it.',
          'Certified elite listener, part-time therapist, full-time menace.',
          'Genuinely one of the best humans on this planet. Okay, cringe limit reached—back to memes.'
        ],
        wishlist: [
          '1 Free coffee / street-food treat on {{sender}} (fine print: remind me 4 times)',
          'Zero-judgment 2 AM rant pass (valid even if you are 100% wrong)',
          'Full playlist / aux control (no roasting your music taste for 60 whole minutes)',
          '1 \'I Told You So\' Shield — {{sender}} is legally barred from saying it once',
          'Instant hype-squad backup whenever {{name}} sends a \'wait should I do this\' text'
        ],
        fortunes: [
          'Forecast for {{name}}: 100% chance of replying to a text in your head and forgetting to hit send.',
          'Lucky Number: 0 — the exact number of bugs {{sender}} swears this site has.',
          'Plot Twist: You now owe {{sender}} a snack for surviving this website.',
          'Breaking News: Local {{relation}} {{name}} declared officially iconic by unnamed sources.',
          'Pro Tip: Never trust a sticky note that says DO NOT PEEL.'
        ]
      },
      'best-friend': {
        splashEyebrow: 'CERTIFIED UNHINGED APPRECIATION FOR {{name}}',
        splashSub: 'Built at an ungodly hour by {{sender}} (your chaotic {{relation}}) instead of sleeping.',
        splashBtn: 'Open Before It Self-Destructs',
        splashAudioNote: '1-tap starts soundtrack + Old Radio Filter (legally required vibe check)',
        headline: 'Official Fan Club for {{name}}',
        mainLetter: 'Yo {{name}},\n\nI was gonna just send a meme, but apparently you deserve an entire retro operating system for putting up with me as your {{relation}}. You\'re somehow both my funniest friend and the voice of reason when my ideas get questionable.\n\nGo raid the compliment jar, claim the snacks I definitely owe you, and do NOT peel the suspicious yellow sticky note.\n\n— {{sender}}',
        stickyNote: 'Reminder for {{name}}: {{sender}} owes you snacks, patience, and 1 dramatic pep talk.',
        secretWish: 'Jokes aside for 2 seconds: life is wildly better having {{name}} in my corner. Never change (except maybe reply faster lol).',
        timeCapsule: 'Dear Future {{name}}: If you and {{sender}} aren\'t still sending questionable memes at 1 AM, fix that immediately.',
        statusStat: 'Bestie bond: Held together by memes & iced drinks',
        stepMessages: {
          step1: 'Blow out the appreciation candles, {{name}}, before the pixels overheat!',
          step2: 'Pop the ceiling balloons! Every pop = +10 chaotic bestie XP.',
          step3: 'Exhibit A through Z: Rare evidence of {{name}} tolerating {{sender}}.',
          step4: '{{sender}} wrote genuine words in read_me.txt. Witness this rare event.',
          step5: 'Tap the jar whenever imposter syndrome tries anything funny, {{name}}.',
          step6: 'Rob {{sender}} legally using the coupons inside wishlist.doc!',
          step7: 'A time capsule message left in the RAM for next year.',
          step8: 'Final boss unlocked! Secret note + questionable Emgineer credits.'
        },
        reasons: [
          '{{name}} is the first person I want to tell dumb gossip to.',
          'You make boring errands feel like a slightly chaotic sitcom.',
          'Zero fake energy, 100% elite {{relation}} vibes.',
          'You let me send 7 voice notes in a row without filing a complaint.',
          'Somehow always knows the exact song, meme, or snack for the mood.',
          'Honestly just glad you exist, {{name}}. Okay back to sarcasm.'
        ],
        wishlist: [
          'Emergency snack drop on {{sender}} (iced coffee / momos / fries)',
          '1 "No Explaining Needed" vent call whenever, wherever',
          'Full DJ rights in the car/hangout for a solid hour',
          'Guaranteed hype comments on every photo you post',
          '1 Free chore or errand pass handed straight to {{sender}}'
        ],
        fortunes: [
          'Forecast: Unhinged laughter with {{name}} within the next 48 hours.',
          'Warning: Do NOT peel the yellow note on the right. I\'m serious.',
          'Lucky Item: Whatever iced drink {{name}} buys next.',
          'Breaking News: {{name}} named Best {{relation}} of the Decade (unanimous vote).',
          'Bug Report: Found 0 bugs because {{sender}} refused to test edge cases.'
        ]
      },
      anniversary: {
        splashEyebrow: 'MILESTONE DROP FOR {{name}} (NO REFUNDS)',
        splashSub: 'Crafted by {{sender}}, your long-term {{relation}}, with mild sleep deprivation and major affection.',
        splashBtn: 'Open Anniversary.exe',
        splashAudioNote: '1-tap starts soundtrack + Old Radio Filter (slow-dance acoustics enabled)',
        headline: 'Happy Anniversary, {{name}}! 🎉',
        mainLetter: 'Hey {{name}},\n\nAnother whole chapter together and somehow you still haven\'t cancelled your subscription to {{sender}} as your {{relation}}. Truly a miracle of modern patience.\n\nPress play on the boombox, flip through our favorite Polaroids, claim every single date coupon, and please stay away from the yellow DO NOT PEEL pad.\n\n— Always yours, {{sender}}',
        stickyNote: 'Rule for {{name}}: You\'re stuck with {{sender}} for another year. Cute snacks included.',
        secretWish: 'Sappy mode ON for a sec: every quiet morning, dumb inside joke, and big adventure with {{name}} is still my favorite thing ever.',
        timeCapsule: 'Dear Future {{name}}: Hope next anniversary we\'re celebrating somewhere cozy with zero adulting required — {{sender}}.',
        statusStat: 'Relationship uptime: 99.999% (minor snack disputes)',
        stepMessages: {
          step1: 'Blow out the anniversary candles together, {{name}}!',
          step2: 'Celebration unlocked! Tap the ceiling balloons to pop \'em.',
          step3: 'Opening the camera roll archive of us looking ridiculously cute.',
          step4: 'Actual mushy words from {{sender}} waiting inside read_me.txt.',
          step5: 'Emergency sweet reminders queued up inside the compliment jar.',
          step6: 'Claim your VIP date coupons in wishlist.doc before they "expire"!',
          step7: 'A tiny note sealed in time_capsule.txt for next year\'s us.',
          step8: 'Final secret wish + meet the certified Emgineer behind this.'
        },
        reasons: [
          '{{name}} still laughs at jokes I\'ve repeated six times.',
          'Doing literally nothing with you somehow beats every fancy plan.',
          'Still my favorite {{relation}} in this and every parallel universe.',
          'You share snacks (most of the time) which proves true devotion.',
          'Every bad day shrinks down the second I talk to {{name}}.',
          'Okay, maximum sappiness reached—go check the prank sticky pad.'
        ],
        wishlist: [
          'Fancy or street-food date night fully funded by {{sender}}',
          'Full remote / movie pick veto power for an entire weekend',
          'Spontaneous dessert run—no excuses accepted',
          '1 Long uninterrupted walk with phones on Do Not Disturb',
          'Foot/shoulder massage ticket redeemable immediately'
        ],
        fortunes: [
          'Milestone Forecast: Many more cozy mornings & stolen hoodies ahead.',
          'Love Bug Check: 0 software bugs, infinite butterflies.',
          'VIP Pass: {{name}} is always right for the next 24 hours.',
          'Cosmic Spoiler: {{sender}} likes you an absurd amount.',
          'Reminder: Whatever you do, do NOT peel the secret yellow note.'
        ]
      },
      congrats: {
        splashEyebrow: 'MAIN CHARACTER ALERT FOR {{name}}',
        splashSub: 'Emergency hype website thrown together by {{sender}} (your loudest {{relation}}) because texts weren\'t loud enough.',
        splashBtn: 'Claim Victory.exe',
        splashAudioNote: '1-tap starts victory soundtrack + Old Radio Filter (celebration volume advised)',
        headline: 'SHEESH, YOU DID IT {{name}}!!',
        mainLetter: 'Let\'s gooooo {{name}},\n\nRemember when things looked chaotic and annoying? Well look at you now—officially flexing a huge win while {{sender}} brags about knowing you.\n\nBlow out the victory candles, pop all the balloons, claim your celebratory treats, and ignore whatever weird sticky note is sitting on the desk.\n\n— Your #1 Hype Squad, {{sender}}',
        stickyNote: 'Notice for {{name}}: Humble modesty is BANNED today. Celebrate loudly.',
        secretWish: 'Seriously though: watching {{name}} work hard and win big never gets old. Here\'s to ten more wins right after this one.',
        timeCapsule: 'Future {{name}} check-in: Bet you crushed whatever scared you next too. Proud of you always — {{sender}}.',
        statusStat: 'Hype level: Deafening (courtesy of {{sender}})',
        stepMessages: {
          step1: 'Blow out the victory candles, champ {{name}}!',
          step2: 'CONGRATS {{name}}!! Pop the ceiling balloons like confetti cannons!',
          step3: 'Cue the montage! Evidence of {{name}}\'s greatness loading...',
          step4: '{{sender}} drafted a victory speech inside read_me.txt.',
          step5: 'Pull some hype notes from reasons.exe whenever you forget how cool you are.',
          step6: 'Victory spoils await inside wishlist.doc—stamp away!',
          step7: 'Saved this W inside time_capsule.txt for next year.',
          step8: 'Secret congratulations + meet the dubious Emgineer.'
        },
        reasons: [
          '{{name}} literally locked in and made it look effortless.',
          'Zero luck, 100% grit (and maybe a tiny bit of caffeine).',
          'Everyone watching knew {{name}} was built for this.',
          'You make winning look dangerously stylish.',
          'Official bragging rights unlocked for the next 30 business days.',
          'Seriously so proud of you, {{name}}!!'
        ],
        wishlist: [
          '1 Victory dessert / iced drink run on {{sender}}\'s tab',
          'Full 30-day license to brag without interruption',
          '1 Annoying chore handed directly over to {{sender}}',
          'Victory feast where {{name}} chooses the whole menu',
          'Guaranteed standing ovation at our next hangout'
        ],
        fortunes: [
          'Stock Report: {{name}}\'s aura up 4,000% this quarter.',
          'Headline: Local icon {{name}} unstoppable, experts baffled.',
          'Lucky Reward: Ask {{sender}} for coffee right now—it\'s legally binding.',
          'Career Tip: Celebrate first, worry later.',
          'Suspicious Warning: That yellow sticky pad is definitely hiding something.'
        ]
      }
    },
    sweet: {
      birthday: {
        splashEyebrow: 'SPECIAL DELIVERY FOR {{name}}',
        splashSub: 'Prepared with love by {{sender}} ({{relation}}). Tap below to unwrap your desktop & start the music.',
        splashBtn: 'Open Card',
        splashAudioNote: '1-tap starts soundtrack with Old Radio Filter ON',
        headline: 'Happy Birthday, {{name}}!',
        mainLetter: 'Dear {{name}},\n\nHaving you in my life as my {{relation}} makes every ordinary day feel warmer and lighter. I put together this little desktop keepsake so you always have a pocket-sized reminder of how loved you are.\n\nEnjoy the slideshow, pull a few notes from the compliment jar, and have the sweetest day!\n\n— {{sender}}',
        stickyNote: 'Birthday Rule #1 for {{name}}: Zero stress today, maximum dessert.',
        secretWish: 'May this next trip around the sun bring {{name}} calm mornings, big laughs, and every gentle thing you have been hoping for.',
        timeCapsule: 'Dear future {{name}}: Never forget how grateful {{sender}} is to call you my {{relation}}. Hope next year is overflowing with joy!',
        statusStat: 'Birthday mood: 100% celebrated for {{name}}',
        stepMessages: OCCASIONS.birthday.defaultSteps,
        reasons: [
          '{{name}} brings calm and kindness everywhere you go.',
          'Your laugh fixes even the toughest days.',
          'Being your {{relation}} is genuinely one of my favorite things.',
          'You make tiny everyday errands feel like adventures.'
        ],
        wishlist: [
          'Birthday coffee or boba run on {{sender}}',
          'Dinner or takeout of {{name}}\'s absolute choice',
          'A no-rush weekend hangout with snacks',
          'One favor redeemed anytime, no questions asked'
        ],
        fortunes: OCCASIONS.birthday.defaultFortunes
      },
      'best-friend': {
        splashEyebrow: 'SPECIAL DELIVERY FOR {{name}}',
        splashSub: 'Prepared with love by {{sender}} ({{relation}}). Tap below to unwrap your desktop & start the music.',
        splashBtn: 'Open Card',
        splashAudioNote: '1-tap starts soundtrack with Old Radio Filter ON',
        headline: 'For My Favorite {{relation}}, {{name}}',
        mainLetter: 'Hey {{name}},\n\nJust an unprompted reminder that you are the best {{relation}} anyone could ask for. Thank you for every late-night chat, every honest pep talk, and every small kindness you give so effortlessly.\n\nFlip through our memories and claim your appreciation coupons whenever you want!\n\n— {{sender}}',
        stickyNote: 'PSA for {{name}}: You make life noticeably better just by being in it.',
        secretWish: 'Always wishing {{name}} soft landings, loud belly laughs, and friends who show up for you the way you show up for everyone else.',
        timeCapsule: 'Next year check-in for {{name}}: Still rooting for you every single day — love, {{sender}}.',
        statusStat: 'Friendship meter: Permanently off the charts for {{name}}',
        stepMessages: OCCASIONS['best-friend'].defaultSteps,
        reasons: [
          '{{name}} listens without ever making anyone feel rushed.',
          'You give the best advice and even better company.',
          'No one else shares my exact wavelength like {{name}}.',
          'You show up when it counts most.'
        ],
        wishlist: [
          'Emergency vent session + comfort snacks on call',
          'Iced drink delivery on a rough weekday',
          'Cozy playlist swap & catch-up walk',
          'Movie night with full veto power for {{name}}'
        ],
        fortunes: OCCASIONS['best-friend'].defaultFortunes
      },
      anniversary: {
        splashEyebrow: 'SPECIAL DELIVERY FOR {{name}}',
        splashSub: 'Prepared with love by {{sender}} ({{relation}}). Tap below to unwrap your desktop & start the music.',
        splashBtn: 'Open Card',
        splashAudioNote: '1-tap starts soundtrack with Old Radio Filter ON',
        headline: 'Happy Anniversary, {{name}}!',
        mainLetter: 'Dearest {{name}},\n\nLooking back at everything we have shared makes me so thankful to call you my {{relation}}. Even the quiet, ordinary in-between days with you are my favorite chapters.\n\nPress play on the stereo, revisit our Polaroids, and unlock your secret note in final_gift.exe!\n\n— {{sender}}',
        stickyNote: '{{name}} is still my favorite person to do absolutely nothing with.',
        secretWish: 'Here is to many more seasons of shared inside jokes, kitchen dancing, and growing side by side, {{name}}.',
        timeCapsule: 'Message for next year: Still choosing {{name}} in every season — {{sender}}.',
        statusStat: 'Milestone status: Happily counting memories with {{name}}',
        stepMessages: OCCASIONS.anniversary.defaultSteps,
        reasons: [
          'Every ordinary moment feels warmer with {{name}}.',
          'You always know how to make me smile without trying.',
          'Thank you for being my steady {{relation}}.',
          'Our inside jokes never get old.'
        ],
        wishlist: [
          'Home-cooked dinner (or favorite spot) date night',
          'Golden-hour walk with phones on silent',
          'Handwritten postcard tucked in your bag',
          'Weekend mini-adventure planned by {{sender}}'
        ],
        fortunes: OCCASIONS.anniversary.defaultFortunes
      },
      congrats: {
        splashEyebrow: 'SPECIAL DELIVERY FOR {{name}}',
        splashSub: 'Prepared with love by {{sender}} ({{relation}}). Tap below to unwrap your desktop & start the music.',
        splashBtn: 'Open Card',
        splashAudioNote: '1-tap starts soundtrack with Old Radio Filter ON',
        headline: 'Huge Congrats, {{name}}!!',
        mainLetter: 'Way to go, {{name}}!\n\nSeeing my {{relation}} pull this off is genuinely inspiring. You put in the patience, late hours, and heart—and now you get to soak in every bit of this win.\n\nBlow out the celebration candles and claim your victory treats!\n\n— {{sender}}',
        stickyNote: '{{name}} worked hard for this—do NOT rush past celebrating it!',
        secretWish: 'May this milestone open doors for {{name}} that feel exciting, energizing, and unmistakably meant for you.',
        timeCapsule: 'For next year: Remember how proud {{sender}} was of {{name}} on this big day!',
        statusStat: 'Achievement unlocked: Proud of {{name}} x1000',
        stepMessages: OCCASIONS.congrats.defaultSteps,
        reasons: [
          '{{name}} never gave up even when things got tricky.',
          'Your dedication inspires everyone around you.',
          'You earned every bit of this celebration!',
          'Cheering for {{name}} always comes easy.'
        ],
        wishlist: [
          'Celebratory toast & sweet treat on {{sender}}',
          'Bragging rights for the next 30 days straight',
          'One errand or chore happily taken off your plate',
          'Victory hangout whenever your schedule clears'
        ],
        fortunes: OCCASIONS.congrats.defaultFortunes
      }
    }
  };

  const api = {
    THEMES: THEMES,
    OCCASIONS: OCCASIONS,
    TONE_PRESETS: TONE_PRESETS,
    getTheme: function (id) {
      return THEMES[id] || THEMES['pastel-gingham'];
    },
    getOccasion: function (id) {
      return OCCASIONS[id] || OCCASIONS.birthday;
    },
    getPreset: function (occasionId, tone) {
      var toneKey = tone === 'sweet' ? 'sweet' : 'goofy';
      var byTone = TONE_PRESETS[toneKey] || TONE_PRESETS.goofy;
      return byTone[occasionId] || byTone.birthday;
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  root.RetroThemes = api;
})(typeof window !== 'undefined' ? window : globalThis);
