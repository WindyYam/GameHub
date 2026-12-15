// ===========================================================================
// PROCEDURAL CANVAS2D CHARACTER FACES, UNIFORMS & HUD PORTRAITS
// ===========================================================================
(function (DB) {
  'use strict';
  const { makeCanvasTex, roundRect } = DB;

// Realistic Comic-Book 5-Expression Face Textures (Loomis proportions mapped seamlessly to sculpted head!)
// Expressions: 'idle' | 'fight' | 'hit' | 'hurt' | 'defeated'
function makeFaceTexture(archetype, expr = 'idle') {
  return makeCanvasTex(512, 512, (ctx) => {
    const skinMap = {
      jack: '#f3c19b',
      guard: '#f0bd97',
      tactical: '#9b643c',
      heavy: '#ecb790',
      boss: '#e9b28a',
      granny: '#f4c7a8',
      pajama: '#ecc09d',
      brute: '#e8b38d',
      janitor: '#edb995',
      delivery: '#f0be99',
      fatty: '#f3c19b',
      police: '#f1be98',
      hotdogger: '#f2bf99',
      skewer: '#eab28a',
      workerLadder: '#efba93',
      workerDrill: '#ecb68e',
      oldman: '#f2c3a2',
      umbrellaWoman: '#f6cbb0',
      businessman: '#f1be98',
      trainBoss: '#e2a37a',
      scooterBro: '#f0be96',
      barista: '#ecc09d',
      receptionist: '#f4c8aa',
      intern: '#f5ccb0',
      towerBoss: '#eab48c',
      ceoBoss: '#f1bd94'
    };
    const shadowMap = {
      jack: '#cf8e67',
      guard: '#ca8964',
      tactical: '#6e4021',
      heavy: '#c4835f',
      boss: '#be7d59',
      granny: '#cf9678',
      pajama: '#c58d6c',
      brute: '#bf805d',
      janitor: '#c68864',
      delivery: '#ca8a64',
      fatty: '#cb8d68',
      police: '#c88a64',
      hotdogger: '#c98a64',
      skewer: '#be805a',
      workerLadder: '#c48660',
      workerDrill: '#c0825c',
      oldman: '#cc9272',
      umbrellaWoman: '#d2987c',
      businessman: '#c78862',
      trainBoss: '#b4724e',
      scooterBro: '#c88a64',
      barista: '#c68d68',
      receptionist: '#ce9474',
      intern: '#ce9678',
      towerBoss: '#bf8058',
      ceoBoss: '#c68760'
    };
    const skin = skinMap[archetype] || '#f3c19b';
    const shadow = shadowMap[archetype] || '#cf8e67';

    ctx.fillStyle = skin;
    ctx.fillRect(0, 0, 512, 512);

    // Realistic craniofacial contour shading (temples, cheekbones, hollow under-cheek, brow shadow, chin cleft)
    ctx.fillStyle = shadow;
    ctx.globalAlpha = 0.24;
    // Temple & jaw side planes
    ctx.fillRect(0, 0, 74, 512);
    ctx.fillRect(438, 0, 74, 512);
    // Under-cheekbone contour
    ctx.beginPath(); ctx.moveTo(118, 286); ctx.lineTo(175, 314); ctx.lineTo(146, 368); ctx.lineTo(106, 336); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(394, 286); ctx.lineTo(337, 314); ctx.lineTo(366, 368); ctx.lineTo(406, 336); ctx.closePath(); ctx.fill();
    // Eye socket shadow under brow ridge
    ctx.beginPath(); ctx.ellipse(180, 224, 52, 20, 0.08, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(332, 224, 52, 20, -0.08, 0, Math.PI * 2); ctx.fill();
    // Nose side shadow & under-lip shadow
    ctx.beginPath(); ctx.moveTo(256, 226); ctx.lineTo(276, 306); ctx.lineTo(248, 310); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(256, 412, 34, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1.0;

    // Tactical trimmed beard & jawline stubble / Pajama neighbor scruff
    if (archetype === 'tactical') {
      ctx.fillStyle = '#1b181c';
      ctx.beginPath();
      ctx.moveTo(118, 318);
      ctx.quadraticCurveTo(140, 444, 256, 466);
      ctx.quadraticCurveTo(372, 444, 394, 318);
      ctx.lineTo(362, 326);
      ctx.quadraticCurveTo(340, 396, 256, 410);
      ctx.quadraticCurveTo(172, 396, 150, 326);
      ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(182, 356); ctx.quadraticCurveTo(256, 338, 330, 356);
      ctx.lineTo(336, 376); ctx.quadraticCurveTo(256, 364, 176, 376);
      ctx.closePath(); ctx.fill();
    } else if (archetype === 'pajama') {
      ctx.fillStyle = 'rgba(72, 58, 48, 0.34)';
      ctx.beginPath();
      ctx.moveTo(132, 332);
      ctx.quadraticCurveTo(156, 446, 256, 462);
      ctx.quadraticCurveTo(356, 446, 380, 332);
      ctx.lineTo(344, 352);
      ctx.quadraticCurveTo(256, 344, 168, 352);
      ctx.closePath(); ctx.fill();
    } else if (archetype === 'granny') {
      // Rosy blush & smile-line wrinkles
      ctx.fillStyle = 'rgba(225, 110, 115, 0.25)';
      ctx.beginPath(); ctx.ellipse(152, 294, 28, 16, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(360, 294, 28, 16, 0, 0, Math.PI * 2); ctx.fill();
    } else if (archetype === 'umbrellaWoman') {
      // Chic rosy blush & beauty mark
      ctx.fillStyle = 'rgba(232, 102, 120, 0.26)';
      ctx.beginPath(); ctx.ellipse(150, 296, 26, 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(362, 296, 26, 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#2c1e1a';
      ctx.beginPath(); ctx.arc(348, 326, 4.5, 0, Math.PI * 2); ctx.fill();
    } else if (archetype === 'oldman') {
      // Forehead & laugh-line wrinkles
      ctx.strokeStyle = 'rgba(130, 88, 66, 0.45)'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(192, 160); ctx.lineTo(320, 160); ctx.moveTo(206, 174); ctx.lineTo(306, 174); ctx.stroke();
    } else if (archetype === 'workerLadder' || archetype === 'workerDrill') {
      // Rugged worker stubble shadow
      ctx.fillStyle = 'rgba(64, 48, 38, 0.28)';
      ctx.beginPath();
      ctx.moveTo(132, 336); ctx.quadraticCurveTo(158, 444, 256, 460);
      ctx.quadraticCurveTo(354, 444, 380, 336);
      ctx.lineTo(344, 354); ctx.quadraticCurveTo(256, 346, 168, 354);
      ctx.closePath(); ctx.fill();
    } else if (archetype === 'trainBoss') {
      // Heavy full dark & silver-flecked conductor beard painted on jawline + thick mustache
      ctx.fillStyle = '#2a2220';
      ctx.beginPath();
      ctx.moveTo(106, 304); ctx.quadraticCurveTo(132, 470, 256, 492);
      ctx.quadraticCurveTo(380, 470, 406, 304);
      ctx.lineTo(364, 320); ctx.quadraticCurveTo(340, 400, 256, 412);
      ctx.quadraticCurveTo(172, 400, 148, 320);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#6c6864'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(190, 424); ctx.lineTo(202, 456); ctx.moveTo(322, 424); ctx.lineTo(310, 456); ctx.stroke();
    } else if (archetype === 'fatty') {
      // Chubby rosy cheeks & double-chin crease
      ctx.fillStyle = 'rgba(228, 116, 108, 0.26)';
      ctx.beginPath(); ctx.ellipse(142, 298, 34, 20, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(370, 298, 34, 20, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = shadow; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(192, 434); ctx.quadraticCurveTo(256, 456, 320, 434); ctx.stroke();
    } else if (archetype === 'receptionist') {
      // Rosy glam blush & sharp beauty mark
      ctx.fillStyle = 'rgba(235, 92, 128, 0.28)';
      ctx.beginPath(); ctx.ellipse(148, 296, 26, 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(364, 296, 26, 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#241418'; ctx.beginPath(); ctx.arc(160, 324, 5, 0, Math.PI * 2); ctx.fill();
    } else if (archetype === 'intern') {
      // Constant panicked sweat drops on temple!
      ctx.fillStyle = '#7ce2ff'; ctx.strokeStyle = '#141822'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(394, 152); ctx.quadraticCurveTo(414, 190, 394, 198); ctx.quadraticCurveTo(374, 190, 394, 152); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if (archetype === 'barista') {
      // Cute latte-art freckle dots
      ctx.fillStyle = 'rgba(130, 74, 42, 0.42)';
      [[154, 292], [170, 300], [186, 294], [326, 294], [342, 300], [358, 292]].forEach(([fx, fy]) => {
        ctx.beginPath(); ctx.arc(fx, fy, 4, 0, Math.PI * 2); ctx.fill();
      });
    }

    // Bruise / scuff marks when hurt or defeated!
    if (expr === 'hurt' || expr === 'defeated') {
      ctx.fillStyle = expr === 'defeated' ? 'rgba(138, 52, 82, 0.42)' : 'rgba(176, 62, 68, 0.28)';
      ctx.beginPath(); ctx.ellipse(158, 296, 34, 18, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#6c222a'; ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(142, 292); ctx.lineTo(164, 298);
      ctx.moveTo(148, 302); ctx.lineTo(172, 306);
      ctx.stroke();
      if (expr === 'defeated') {
        // Second bruise on opposite brow/cheek
        ctx.fillStyle = 'rgba(120, 48, 86, 0.45)';
        ctx.beginPath(); ctx.ellipse(348, 286, 30, 16, 0.2, 0, Math.PI * 2); ctx.fill();
      }
      // Comic blue sweat droplet on temple when hurt!
      if (expr === 'hurt') {
        ctx.fillStyle = '#7ce2ff'; ctx.strokeStyle = '#141822'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(392, 162); ctx.quadraticCurveTo(412, 198, 392, 206); ctx.quadraticCurveTo(372, 198, 392, 162); ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
    }

    ctx.strokeStyle = '#141822';
    ctx.lineWidth = 8;

    // ---- EYES & EYEBROWS (at realistic vertical midpoint: y ~ 236) ----
    if (archetype === 'boss' || archetype === 'ceoBoss' || archetype === 'scooterBro') {
      // Reflective sunglasses (gold aviators for CEO, neon shades for Tech Bro, tactical shades for Boss)
      const isCeo = archetype === 'ceoBoss';
      const isBro = archetype === 'scooterBro';
      ctx.fillStyle = isCeo ? '#2a1808' : (isBro ? '#18142c' : '#141926');
      ctx.strokeStyle = isCeo ? '#ffd54f' : (isBro ? '#00e5ff' : '#141822');
      ctx.lineWidth = isCeo ? 9 : 8;
      roundRect(ctx, 118, 212, 118, 56, isCeo ? 18 : 10); ctx.fill(); ctx.stroke();
      roundRect(ctx, 276, 212, 118, 56, isCeo ? 18 : 10); ctx.fill(); ctx.stroke();
      ctx.fillRect(232, 224, 48, 10);
      ctx.fillStyle = isCeo ? '#ffe082' : (isBro ? '#ff4081' : '#6ce2ff');
      ctx.beginPath(); ctx.moveTo(132, 260); ctx.lineTo(160, 218); ctx.lineTo(182, 218); ctx.lineTo(154, 260); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(290, 260); ctx.lineTo(318, 218); ctx.lineTo(340, 218); ctx.lineTo(312, 260); ctx.closePath(); ctx.fill();
      if (expr === 'defeated') {
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(148, 218); ctx.lineTo(176, 246); ctx.lineTo(168, 264); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(312, 220); ctx.lineTo(342, 250); ctx.stroke();
      }
    } else if (expr === 'hurt') {
      // Intense realistic pain: tightly squeezed wincing eyes + crow's feet + distressed upturned brows!
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.moveTo(134, 224); ctx.lineTo(212, 244); ctx.lineTo(134, 260);
      ctx.moveTo(378, 224); ctx.lineTo(300, 244); ctx.lineTo(378, 260);
      ctx.stroke();
      // Crow's-feet squeeze lines
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(124, 236); ctx.lineTo(144, 242); ctx.moveTo(388, 236); ctx.lineTo(368, 242);
      ctx.stroke();
      // Pained upturned inner brows
      ctx.strokeStyle = archetype === 'jack' ? '#4a2614' : '#181b22';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(126, 212); ctx.lineTo(216, 192);
      ctx.moveTo(386, 212); ctx.lineTo(296, 192);
      ctx.stroke();
    } else if (expr === 'defeated') {
      // Knocked-out / defeated eyes: dazed heavy-lidded X / rolled-back KO eyes!
      ctx.lineWidth = 11;
      ctx.strokeStyle = '#141822';
      ctx.beginPath();
      // Crisp comic KO X-eyes with bruised under-eye bags
      ctx.moveTo(144, 222); ctx.lineTo(206, 262); ctx.moveTo(206, 222); ctx.lineTo(144, 262);
      ctx.moveTo(306, 222); ctx.lineTo(368, 262); ctx.moveTo(368, 222); ctx.lineTo(306, 262);
      ctx.stroke();
      // Droopy defeated brows
      ctx.strokeStyle = archetype === 'jack' ? '#4a2614' : '#181b22';
      ctx.lineWidth = 13;
      ctx.beginPath();
      ctx.moveTo(130, 206); ctx.lineTo(212, 194);
      ctx.moveTo(382, 206); ctx.lineTo(300, 194);
      ctx.stroke();
    } else {
      // Realistic sharp comic eyes (proportions tailored for realistic face!)
      const eyeH = (expr === 'fight' || expr === 'hit') ? 24 : 28;
      ctx.fillStyle = '#ffffff';
      ctx.lineWidth = 7.5;
      // Left eye
      ctx.beginPath();
      ctx.moveTo(132, 228); ctx.lineTo(216, 234); ctx.lineTo(210, 234 + eyeH); ctx.lineTo(140, 232 + eyeH);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Right eye
      ctx.beginPath();
      ctx.moveTo(380, 228); ctx.lineTo(296, 234); ctx.lineTo(302, 234 + eyeH); ctx.lineTo(372, 232 + eyeH);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Irises & focused pupils
      ctx.fillStyle = archetype === 'jack' ? '#42291c' : '#1c2636';
      ctx.beginPath(); ctx.arc(178, 245, 13.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(334, 245, 13.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#10141e';
      ctx.beginPath(); ctx.arc(179, 245, 7, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(335, 245, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(172, 240, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(328, 240, 4.5, 0, Math.PI * 2); ctx.fill();

      // Crisp upper eyelid ink line
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(126, 226); ctx.lineTo(220, 234);
      ctx.moveTo(386, 226); ctx.lineTo(292, 234);
      ctx.stroke();

      // Realistic expressive eyebrows (angled sharper during 'fight' and 'hit'!)
      ctx.strokeStyle = archetype === 'jack' ? '#4a2614' : (archetype === 'oldman' ? '#e4e9f0' : '#181b22');
      ctx.lineWidth = archetype === 'oldman' ? 18 : 15;
      if (expr === 'hit') {
        // Fierce confident smirk-brow (one cocked slightly higher, intense focus!)
        ctx.beginPath();
        ctx.moveTo(122, 198); ctx.lineTo(220, 218);
        ctx.moveTo(390, 188); ctx.lineTo(292, 214);
        ctx.stroke();
      } else {
        const drop = expr === 'fight' ? 24 : 13;
        ctx.beginPath();
        ctx.moveTo(124, 196); ctx.lineTo(222, 204 + drop);
        ctx.moveTo(388, 196); ctx.lineTo(290, 204 + drop);
        ctx.stroke();
      }
      // Brow tension furrow lines
      ctx.strokeStyle = '#141822'; ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(246, 210); ctx.lineTo(246, 232);
      ctx.moveTo(266, 210); ctx.lineTo(266, 232);
      ctx.stroke();
    }

    // Sculpted comic nose bridge & nostrils (clean minimal comic ink — 3D mesh provides volume!)
    ctx.strokeStyle = '#141822';
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.moveTo(256, 266); ctx.lineTo(262, 304); ctx.lineTo(246, 310);
    ctx.stroke();

    // Round comic wire-rimmed glasses for Granny & Old Man, cat-eye glasses for Receptionist!
    if (archetype === 'granny' || archetype === 'oldman') {
      ctx.strokeStyle = archetype === 'oldman' ? '#b89444' : '#242936';
      ctx.lineWidth = 7;
      ctx.beginPath(); ctx.arc(176, 244, 46, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(336, 244, 46, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(222, 242); ctx.lineTo(290, 242); ctx.stroke();
    } else if (archetype === 'receptionist') {
      ctx.strokeStyle = '#d81b60';
      ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(116, 214); ctx.lineTo(226, 232); ctx.lineTo(214, 272); ctx.lineTo(130, 266); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(396, 214); ctx.lineTo(286, 232); ctx.lineTo(298, 272); ctx.lineTo(382, 266); ctx.closePath(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(226, 238); ctx.lineTo(286, 238); ctx.stroke();
    }

    // ---- MOUTH & MUSTACHE (5 distinct emotional expressions!) ----
    ctx.strokeStyle = '#141822';
    ctx.lineWidth = 7.5;
    if (archetype === 'heavy' || archetype === 'boss' || archetype === 'oldman' || archetype === 'towerBoss') {
      // Open mouth sits neatly below the bold handlebar mustache when shouting / hurt / KO!
      if (expr === 'hurt' || expr === 'fight' || expr === 'defeated') {
        ctx.fillStyle = '#6c1a20';
        roundRect(ctx, 212, 376, 88, expr === 'defeated' ? 32 : 38, 12); ctx.fill(); ctx.stroke();
        if (expr === 'fight' || expr === 'hurt') {
          ctx.fillStyle = '#ffffff'; ctx.fillRect(220, 378, 72, 13);
        }
      }
      // Bold iconic comic handlebar mustache (thick & expressive!)
      ctx.fillStyle = archetype === 'oldman' ? '#e8edf5' : (archetype === 'towerBoss' ? '#362119' : (archetype === 'boss' ? '#454e59' : '#4a2c1d'));
      ctx.beginPath();
      ctx.moveTo(156, 376);
      ctx.quadraticCurveTo(186, 330, 256, 342);
      ctx.quadraticCurveTo(326, 330, 356, 376);
      ctx.quadraticCurveTo(314, 388, 256, 370);
      ctx.quadraticCurveTo(198, 388, 156, 376);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (expr === 'fight') {
      // Fierce open battle-cry / shouting mouth!
      ctx.fillStyle = '#751b22';
      ctx.beginPath();
      ctx.moveTo(194, 360);
      ctx.quadraticCurveTo(256, 346, 318, 360);
      ctx.quadraticCurveTo(324, 416, 256, 418);
      ctx.quadraticCurveTo(188, 416, 194, 360);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(204, 362, 104, 16);
      ctx.fillRect(212, 400, 88, 12);
      ctx.fillStyle = '#d9525a';
      ctx.beginPath(); ctx.ellipse(256, 394, 32, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.stroke();
    } else if (expr === 'hit') {
      // Fierce confident triumphant battle-grin when landing a big hit!
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(192, 370);
      ctx.quadraticCurveTo(258, 360, 326, 350);
      ctx.quadraticCurveTo(318, 394, 256, 398);
      ctx.quadraticCurveTo(204, 396, 192, 370);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(200, 378); ctx.quadraticCurveTo(260, 376, 318, 366); ctx.stroke();
    } else if (expr === 'hurt') {
      // Agonized pain grimace (clenched bared teeth + wide strained mouth!)
      ctx.fillStyle = '#681920';
      ctx.beginPath();
      ctx.moveTo(186, 374);
      ctx.quadraticCurveTo(256, 348, 326, 374);
      ctx.quadraticCurveTo(322, 422, 256, 420);
      ctx.quadraticCurveTo(190, 422, 186, 374);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(202, 370, 108, 17);
      ctx.fillRect(208, 400, 96, 14);
      ctx.strokeRect(202, 370, 108, 17);
    } else if (expr === 'defeated') {
      // Slack dazed KO groan mouth!
      ctx.fillStyle = '#5c1920';
      ctx.beginPath();
      ctx.ellipse(256, 392, 40, 22, 0.08, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#d9626c';
      ctx.beginPath(); ctx.ellipse(268, 406, 22, 12, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else {
      // Realistic focused / determined closed mouth line + subtle lower lip shadow
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(208, 376);
      ctx.quadraticCurveTo(256, 372, 304, 374);
      ctx.stroke();
      ctx.lineWidth = 4;
      ctx.strokeStyle = shadow;
      ctx.beginPath(); ctx.moveTo(234, 392); ctx.lineTo(278, 392); ctx.stroke();
    }
  });
}

const faceTexCache = {};
['jack', 'guard', 'tactical', 'heavy', 'boss', 'granny', 'pajama', 'brute', 'janitor', 'delivery', 'fatty', 'police', 'hotdogger', 'skewer', 'workerLadder', 'workerDrill', 'oldman', 'umbrellaWoman', 'businessman', 'trainBoss', 'scooterBro', 'barista', 'receptionist', 'intern', 'towerBoss', 'ceoBoss'].forEach((a) => {
  faceTexCache[a] = {
    idle:     makeFaceTexture(a, 'idle'),
    fight:    makeFaceTexture(a, 'fight'),
    hit:      makeFaceTexture(a, 'hit'),
    hurt:     makeFaceTexture(a, 'hurt'),
    defeated: makeFaceTexture(a, 'defeated')
  };
});

// Detailed Comic Torso Uniform / Shirt Textures (with crisp inked folds, stitching & patches!)
function makeTorsoTexture(archetype) {
  return makeCanvasTex(512, 512, (ctx, w, h) => {
    if (archetype === 'jack') {
      ctx.fillStyle = '#f6f8fc';
      ctx.fillRect(0, 0, w, h);
      // Subtle shaded underside near waist tuck
      const wg = ctx.createLinearGradient(0, 340, 0, 512);
      wg.addColorStop(0, 'rgba(90, 108, 134, 0)');
      wg.addColorStop(1, 'rgba(65, 82, 108, 0.24)');
      ctx.fillStyle = wg; ctx.fillRect(0, 340, w, 172);
      // Center button placket at u = 0.5 (x = 256)
      ctx.strokeStyle = '#202634';
      ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(246, 40); ctx.lineTo(246, 500); ctx.moveTo(266, 40); ctx.lineTo(266, 500); ctx.stroke();
      for (let y = 130; y <= 440; y += 72) {
        ctx.fillStyle = '#d4dde8';
        ctx.beginPath(); ctx.arc(256, y, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      // Left chest pocket with crisp dark stitching
      ctx.strokeStyle = '#252d3c';
      ctx.lineWidth = 4.5;
      ctx.strokeRect(290, 175, 58, 66);
      ctx.strokeStyle = '#9daec2'; ctx.lineWidth = 2.5;
      ctx.setLineDash([5, 4]);
      ctx.strokeRect(296, 181, 46, 54);
      ctx.setLineDash([]);
      // Wrap the back yoke across both ends of the cylindrical UV.
      ctx.fillStyle = '#e0e8f1';
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.lineTo(115, 0); ctx.lineTo(115, 98);
      ctx.quadraticCurveTo(70, 132, 0, 136); ctx.closePath(); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(w, 0); ctx.lineTo(w - 115, 0); ctx.lineTo(w - 115, 98);
      ctx.quadraticCurveTo(w - 70, 132, w, 136); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#8294ac'; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(115, 98); ctx.quadraticCurveTo(70, 132, 0, 136);
      ctx.moveTo(w - 115, 98); ctx.quadraticCurveTo(w - 70, 132, w, 136);
      ctx.moveTo(5, 139); ctx.lineTo(5, 266);
      ctx.moveTo(w - 5, 139); ctx.lineTo(w - 5, 266);
      ctx.stroke();
      // Bold comic cloth fold & muscle tension lines
      ctx.strokeStyle = '#4c5c74';
      ctx.lineWidth = 4.5;
      [
        [184, 412, 236, 366], [328, 412, 276, 366],
        [152, 290, 214, 248], [360, 290, 298, 248],
        [196, 456, 240, 428], [316, 456, 272, 428],
        [170, 195, 224, 178], [342, 195, 288, 178]
      ].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      });
      // Subtle battle-scuff dust mark near shoulder (like design image!)
      ctx.fillStyle = 'rgba(130, 100, 74, 0.24)';
      ctx.beginPath(); ctx.ellipse(320, 118, 26, 12, 0.25, 0, Math.PI * 2); ctx.fill();
    } else if (archetype === 'granny') {
      // Warm oatmeal-tan knitted cardigan over cream blouse + pearl brooch
      ctx.fillStyle = '#c9ae8c'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f5eedc';
      ctx.beginPath(); ctx.moveTo(200, 40); ctx.lineTo(312, 40); ctx.lineTo(276, 480); ctx.lineTo(236, 480); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#4a3828'; ctx.lineWidth = 5; ctx.stroke();
      // Cozy ribbed sweater knit lines & buttons
      ctx.strokeStyle = 'rgba(92, 68, 46, 0.32)'; ctx.lineWidth = 4;
      for (let y = 70; y < h - 40; y += 44) {
        ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(210, y + 12); ctx.moveTo(302, y + 12); ctx.lineTo(452, y); ctx.stroke();
      }
      ctx.fillStyle = '#6c4f38';
      for (let y = 160; y <= 400; y += 78) { ctx.beginPath(); ctx.arc(224, y, 7, 0, Math.PI * 2); ctx.fill(); }
    } else if (archetype === 'pajama') {
      // Unbuttoned beige bathrobe open over chest & blue striped pajama shirt trim
      ctx.fillStyle = '#c8af8c'; ctx.fillRect(0, 0, w, h);
      // Exposed chest V-opening
      ctx.fillStyle = '#ecc09d';
      ctx.beginPath(); ctx.moveTo(192, 32); ctx.lineTo(320, 32); ctx.lineTo(278, 390); ctx.lineTo(234, 390); ctx.closePath(); ctx.fill();
      // Bathrobe shawl lapel folds & tied belt sash
      ctx.strokeStyle = '#3c2e22'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(192, 32); ctx.lineTo(234, 390); ctx.moveTo(320, 32); ctx.lineTo(278, 390); ctx.stroke();
      ctx.fillStyle = '#b49872'; ctx.fillRect(0, 390, w, 46); ctx.strokeRect(0, 390, w, 46);
      ctx.strokeStyle = '#f0dec0'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(180, 42); ctx.lineTo(220, 376);
      ctx.moveTo(332, 42); ctx.lineTo(292, 376); ctx.stroke();
      ctx.fillStyle = '#bda17b'; ctx.fillRect(116, 245, 72, 84);
      ctx.strokeStyle = '#8f7354'; ctx.lineWidth = 4; ctx.strokeRect(116, 245, 72, 84);
    } else if (archetype === 'brute') {
      // Muscular bare shoulders & ribbed white athletic tank top!
      ctx.fillStyle = '#e8b38d'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f4f6f9';
      ctx.beginPath();
      ctx.moveTo(116, 48); ctx.lineTo(196, 48); ctx.quadraticCurveTo(256, 132, 316, 48); ctx.lineTo(396, 48);
      ctx.quadraticCurveTo(372, 180, 440, 210); ctx.lineTo(440, h); ctx.lineTo(72, h); ctx.lineTo(72, 210);
      ctx.quadraticCurveTo(140, 180, 116, 48);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#202634'; ctx.lineWidth = 5; ctx.stroke();
      // Vertical cotton rib texture & pectoral fold lines
      ctx.strokeStyle = 'rgba(82, 98, 120, 0.24)'; ctx.lineWidth = 3;
      for (let rx = 140; rx <= 372; rx += 28) { ctx.beginPath(); ctx.moveTo(rx, 130); ctx.lineTo(rx, h - 20); ctx.stroke(); }
      ctx.strokeStyle = '#5c6b7c'; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(164, 240); ctx.quadraticCurveTo(212, 266, 248, 250);
      ctx.moveTo(348, 240); ctx.quadraticCurveTo(300, 266, 264, 250); ctx.stroke();
    } else if (archetype === 'janitor') {
      // Blue work shirt + bright neon high-vis safety vest matching reference!
      ctx.fillStyle = '#3d6ea8'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#d9ef32';
      ctx.fillRect(102, 58, 134, 410);
      ctx.fillRect(276, 58, 134, 410);
      ctx.fillStyle = '#202834';
      ctx.fillRect(244, 58, 24, 410);
      ctx.strokeStyle = '#18202c'; ctx.lineWidth = 5;
      ctx.strokeRect(102, 58, 134, 410); ctx.strokeRect(276, 58, 134, 410);
      // Horizontal silver reflective safety bands
      ctx.fillStyle = '#e8f0f6';
      ctx.fillRect(102, 290, 308, 34); ctx.strokeRect(102, 290, 308, 34);
      ctx.fillRect(102, 372, 308, 34); ctx.strokeRect(102, 372, 308, 34);
    } else if (archetype === 'fatty') {
      // Oversized striped casual tee (warm cream & bold crimson-orange bands!)
      ctx.fillStyle = '#fff3dc'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#e55c2e';
      for (let sy = 44; sy < h; sy += 96) {
        ctx.fillRect(0, sy, w, 46);
      }
      ctx.strokeStyle = '#201816'; ctx.lineWidth = 5;
      for (let sy = 44; sy < h; sy += 96) {
        ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(w, sy); ctx.moveTo(0, sy + 46); ctx.lineTo(w, sy + 46); ctx.stroke();
      }
      // Crew neck collar & chest pocket
      ctx.fillStyle = '#f3c19b';
      ctx.beginPath(); ctx.arc(256, 30, 62, 0, Math.PI); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#d4481e';
      ctx.fillRect(298, 152, 74, 72); ctx.strokeRect(298, 152, 74, 72);
    } else if (archetype === 'hotdogger') {
      // Red vendor tee under crisp white butcher apron with hotdog trim!
      ctx.fillStyle = '#e53935'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(112, 86, 288, h - 86);
      ctx.strokeStyle = '#18202c'; ctx.lineWidth = 5; ctx.strokeRect(112, 86, 288, h - 86);
      ctx.fillStyle = '#ffd54f'; ctx.fillRect(148, 120, 216, 46); ctx.strokeRect(148, 120, 216, 46);
      ctx.fillStyle = '#c62828'; ctx.font = 'bold 28px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('HOTDOGS', 256, 152);
    } else if (archetype === 'skewer') {
      // Crisp white chef tee under fiery BBQ orange-red apron!
      ctx.fillStyle = '#f5f7fa'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#d84315';
      ctx.fillRect(108, 86, 296, h - 86);
      ctx.strokeStyle = '#18202c'; ctx.lineWidth = 5; ctx.strokeRect(108, 86, 296, h - 86);
      ctx.fillStyle = '#fff59d'; ctx.fillRect(160, 126, 192, 44); ctx.strokeRect(160, 126, 192, 44);
      ctx.fillStyle = '#bf360c'; ctx.font = 'bold 28px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('BBQ', 256, 157);
    } else if (archetype === 'workerLadder') {
      // Blue chambray work shirt + bright safety-orange reflective construction vest!
      ctx.fillStyle = '#3f6896'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f56a1c';
      ctx.fillRect(102, 58, 136, 410); ctx.fillRect(274, 58, 136, 410);
      ctx.fillStyle = '#202632'; ctx.fillRect(244, 58, 24, 410);
      ctx.strokeStyle = '#18202c'; ctx.lineWidth = 5;
      ctx.strokeRect(102, 58, 136, 410); ctx.strokeRect(274, 58, 136, 410);
      ctx.fillStyle = '#e8f542';
      ctx.fillRect(102, 286, 308, 32); ctx.strokeRect(102, 286, 308, 32);
      ctx.fillRect(102, 368, 308, 32); ctx.strokeRect(102, 368, 308, 32);
    } else if (archetype === 'workerDrill') {
      // Slate-navy mechanic coveralls with tool pocket & yellow utility trim
      ctx.fillStyle = '#344c68'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#161e28'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(256, 62); ctx.lineTo(256, h - 20); ctx.stroke();
      ctx.fillStyle = '#273a50';
      ctx.fillRect(160, 168, 68, 82); ctx.strokeRect(160, 168, 68, 82);
      ctx.fillRect(284, 168, 68, 82); ctx.strokeRect(284, 168, 68, 82);
      // Screwdriver & wrench handles sticking out of pocket
      ctx.fillStyle = '#ff9800'; ctx.fillRect(298, 134, 14, 34); ctx.strokeRect(298, 134, 14, 34);
      ctx.fillStyle = '#cfd8e3'; ctx.fillRect(322, 138, 12, 30); ctx.strokeRect(322, 138, 12, 30);
    } else if (archetype === 'oldman') {
      // Warm forest-olive sweater vest over cream shirt + burgundy bow tie!
      ctx.fillStyle = '#4e6844'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f6efe0';
      ctx.beginPath(); ctx.moveTo(192, 38); ctx.lineTo(320, 38); ctx.lineTo(256, 210); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#243020'; ctx.lineWidth = 5; ctx.stroke();
      // Burgundy bow tie
      ctx.fillStyle = '#a82832';
      ctx.beginPath(); ctx.moveTo(222, 72); ctx.lineTo(256, 90); ctx.lineTo(222, 108); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(290, 72); ctx.lineTo(256, 90); ctx.lineTo(290, 108); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#6c4f38';
      for (let y = 230; y <= 410; y += 78) { ctx.beginPath(); ctx.arc(256, y, 7.5, 0, Math.PI * 2); ctx.fill(); }
    } else if (archetype === 'umbrellaWoman') {
      // Chic teal tailored blazer over cream silk blouse + gold buttons & crimson scarf
      ctx.fillStyle = '#1f6f78'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#fff5e6';
      ctx.beginPath(); ctx.moveTo(196, 40); ctx.lineTo(316, 40); ctx.lineTo(274, 340); ctx.lineTo(238, 340); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#122830'; ctx.lineWidth = 5; ctx.stroke();
      // Crimson silk neck scarf accent
      ctx.fillStyle = '#d63242';
      ctx.beginPath(); ctx.moveTo(212, 62); ctx.lineTo(300, 62); ctx.lineTo(274, 150); ctx.lineTo(238, 150); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffd54f';
      ctx.beginPath(); ctx.arc(224, 310, 8, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(224, 385, 8, 0, Math.PI * 2); ctx.fill();
    } else if (archetype === 'businessman') {
      // Tailored charcoal-navy commuter suit jacket + crisp white shirt + bold crimson tie
      ctx.fillStyle = '#253244'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.moveTo(192, 34); ctx.lineTo(320, 34); ctx.lineTo(268, 250); ctx.lineTo(244, 250); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#10151f'; ctx.lineWidth = 5; ctx.stroke();
      ctx.fillStyle = '#d62828';
      ctx.beginPath(); ctx.moveTo(242, 62); ctx.lineTo(270, 62); ctx.lineTo(276, 260); ctx.lineTo(256, 290); ctx.lineTo(236, 260); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1c2432';
      ctx.beginPath(); ctx.moveTo(170, 44); ctx.lineTo(222, 224); ctx.lineTo(196, 252); ctx.lineTo(148, 128); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(342, 44); ctx.lineTo(290, 224); ctx.lineTo(316, 252); ctx.lineTo(364, 128); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (archetype === 'trainBoss') {
      // Heavy-duty Navy & Hickory-Striped Express Train Driver Vest + Brass Winged Badge + Chain Pocket Watch!
      ctx.fillStyle = '#1e2c44'; ctx.fillRect(0, 0, w, h);
      // Striped railroad engineer work shirt underneath
      ctx.fillStyle = '#d8e4f0';
      ctx.beginPath(); ctx.moveTo(188, 34); ctx.lineTo(324, 34); ctx.lineTo(290, 380); ctx.lineTo(222, 380); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#3c5474'; ctx.lineWidth = 6;
      for (let sx = 204; sx <= 308; sx += 18) { ctx.beginPath(); ctx.moveTo(sx, 40); ctx.lineTo(sx, 370); ctx.stroke(); }
      // Heavy leather/brass suspenders & gold conductor buttons
      ctx.fillStyle = '#4a2e1a';
      ctx.fillRect(156, 40, 38, 430); ctx.fillRect(318, 40, 38, 430);
      ctx.strokeStyle = '#141822'; ctx.lineWidth = 5;
      ctx.strokeRect(156, 40, 38, 430); ctx.strokeRect(318, 40, 38, 430);
      ctx.fillStyle = '#fbbf24';
      [250, 340].forEach((by) => { ctx.beginPath(); ctx.arc(175, by, 10, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(337, by, 10, 0, Math.PI * 2); ctx.fill(); });
      // Winged brass chief engineer badge
      ctx.fillStyle = '#ffd54f';
      ctx.fillRect(344, 132, 62, 32); ctx.strokeRect(344, 132, 62, 32);
    } else if (archetype === 'scooterBro') {
      // Neon-teal hoodie + quilted black puffer vest + "UNICORN" startup badge
      ctx.fillStyle = '#00bfa5'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#1e2634'; ctx.fillRect(96, 42, 320, 420);
      ctx.strokeStyle = '#0f141e'; ctx.lineWidth = 6;
      for (let qy = 90; qy < 430; qy += 66) { ctx.beginPath(); ctx.moveTo(96, qy); ctx.lineTo(416, qy); ctx.stroke(); }
      ctx.fillStyle = '#ff4081'; ctx.fillRect(284, 146, 76, 30); ctx.strokeRect(284, 146, 76, 30);
    } else if (archetype === 'barista') {
      // Crisp white tee + Emerald green coffee apron + whipped cream pin
      ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#147a4b'; ctx.fillRect(114, 128, 284, 360);
      ctx.fillRect(142, 42, 30, 100); ctx.fillRect(340, 42, 30, 100);
      ctx.strokeStyle = '#0b3d26'; ctx.lineWidth = 5;
      ctx.strokeRect(114, 128, 284, 360);
      ctx.fillStyle = '#ffd54f'; ctx.beginPath(); ctx.arc(256, 232, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (archetype === 'receptionist') {
      // Magenta power blazer + pearl necklace + "HR" badge
      ctx.fillStyle = '#c2185b'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#fff5f8';
      ctx.beginPath(); ctx.moveTo(194, 36); ctx.lineTo(318, 36); ctx.lineTo(256, 236); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#4a0b24'; ctx.lineWidth = 5; ctx.stroke();
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < 7; i++) {
        ctx.beginPath(); ctx.arc(206 + i * 16.5, 90 + Math.sin(i * 0.5) * 18, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = '#ffd54f'; ctx.fillRect(286, 154, 62, 28); ctx.strokeRect(286, 154, 62, 28);
    } else if (archetype === 'intern') {
      // Rumpled sweat-stained white dress shirt + crooked red tie + lanyard
      ctx.fillStyle = '#eef2f6'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(130, 185, 225, 0.42)';
      ctx.beginPath(); ctx.ellipse(156, 200, 34, 48, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(356, 200, 34, 48, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e53935'; ctx.strokeStyle = '#141822'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(240, 56); ctx.lineTo(270, 56); ctx.lineTo(304, 272); ctx.lineTo(282, 300); ctx.lineTo(256, 268); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (archetype === 'towerBoss') {
      // Royal Crimson-and-Gold Velvet Concierge Tailcoat + Double-Breasted Gold Buttons
      ctx.fillStyle = '#991b2e'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#20161c';
      ctx.beginPath(); ctx.moveTo(192, 36); ctx.lineTo(320, 36); ctx.lineTo(256, 220); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 7; ctx.stroke();
      ctx.fillStyle = '#ffd54f';
      [190, 260, 330, 400].forEach((by) => {
        ctx.beginPath(); ctx.arc(198, by, 12, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(314, by, 12, 0, Math.PI * 2); ctx.fill();
      });
    } else if (archetype === 'ceoBoss') {
      // Luxurious Charcoal-Gold Pinstripe Billionaire Suit + Silk Gold Vest + Crimson Power Tie
      ctx.fillStyle = '#1b1d28'; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#d4a644'; ctx.lineWidth = 3;
      for (let px = 28; px < w; px += 34) { ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, h); ctx.stroke(); }
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.moveTo(188, 36); ctx.lineTo(324, 36); ctx.lineTo(270, 254); ctx.lineTo(242, 254); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#10141e'; ctx.lineWidth = 5; ctx.stroke();
      ctx.fillStyle = '#d4a644'; ctx.fillRect(210, 224, 92, 210); ctx.strokeRect(210, 224, 92, 210);
      ctx.fillStyle = '#dc2626';
      ctx.beginPath(); ctx.moveTo(240, 56); ctx.lineTo(272, 56); ctx.lineTo(278, 250); ctx.lineTo(256, 282); ctx.lineTo(234, 250); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ffd54f'; ctx.fillRect(310, 146, 54, 22); ctx.strokeRect(310, 146, 54, 22);
    } else if (archetype === 'delivery') {
      // Red & navy express courier zip polo with white stripe + brown satchel strap!
      ctx.fillStyle = '#243a62'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#d82c2c';
      ctx.fillRect(70, 56, 372, 220);
      ctx.fillStyle = '#f5f7fa';
      ctx.fillRect(70, 268, 372, 24);
      ctx.strokeStyle = '#141a24'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(256, 56); ctx.lineTo(256, 360); ctx.stroke();
      // Diagonal courier satchel strap
      ctx.fillStyle = '#7c4e28';
      ctx.beginPath(); ctx.moveTo(118, 40); ctx.lineTo(164, 40); ctx.lineTo(400, 480); ctx.lineTo(350, 480); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Express chest patch
      ctx.fillStyle = '#ffd54f'; ctx.fillRect(284, 146, 68, 34); ctx.strokeRect(284, 146, 68, 34);
    } else if (archetype === 'tactical') {
      // Dark navy under-shirt + High-vis Neon Yellow-Green Diamond-Mesh Tactical Vest!
      ctx.fillStyle = '#202e44';
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#d0ef28';
      ctx.fillRect(0, 56, w, 405);
      // Fine hi-vis safety mesh diamond texture
      ctx.strokeStyle = 'rgba(92, 118, 16, 0.28)';
      ctx.lineWidth = 2;
      for (let x = -h; x < w + h; x += 18) {
        ctx.beginPath(); ctx.moveTo(x, 56); ctx.lineTo(x + 405, 461); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(x + 405, 56); ctx.lineTo(x, 461); ctx.stroke();
      }
      // Heavy dark tactical webbing & trim
      ctx.fillStyle = '#18202c';
      ctx.fillRect(0, 52, w, 18);
      ctx.fillRect(0, 444, w, 26);
      ctx.fillRect(106, 68, 26, 380);
      ctx.fillRect(380, 68, 26, 380);
      // Crisp gleaming silver-white horizontal & vertical reflective strips!
      const drawReflective = (x, y, rw, rh) => {
        ctx.fillStyle = '#dfe9f2'; ctx.fillRect(x, y, rw, rh);
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x, y + 4, rw, 8);
        ctx.strokeStyle = '#141924'; ctx.lineWidth = 5; ctx.strokeRect(x, y, rw, rh);
      };
      drawReflective(0, 280, w, 36);
      drawReflective(0, 362, w, 36);
      drawReflective(184, 68, 30, 376);
      drawReflective(298, 68, 30, 376);
      drawReflective(40, 68, 28, 376);
      drawReflective(444, 68, 28, 376);
      // Center heavy zipper & tactical chest pouches with buckles
      ctx.strokeStyle = '#121620'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.moveTo(256, 52); ctx.lineTo(256, 468); ctx.stroke();
      [170, 282].forEach((px) => {
        ctx.fillStyle = '#222d3c'; ctx.fillRect(px, 162, 60, 76); ctx.strokeRect(px, 162, 60, 76);
        ctx.fillStyle = '#38485c'; ctx.fillRect(px + 6, 168, 48, 22); ctx.strokeRect(px + 6, 168, 48, 22);
      });
    } else {
      // Security Guard / Heavy / Boss / City Policeman Crisp Detailed Uniform Shirt
      const isPolice = archetype === 'police';
      const baseCol = archetype === 'boss' ? '#192b52' : (isPolice ? '#4888c8' : '#2f5992');
      ctx.fillStyle = baseCol;
      ctx.fillRect(0, 0, w, h);
      // Subtle comic torso shading & fabric folds
      ctx.strokeStyle = isPolice ? '#244d7a' : '#172844'; ctx.lineWidth = 4.5;
      [[158, 368, 226, 336], [354, 368, 286, 336], [164, 424, 230, 396], [348, 424, 282, 396]].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      });
      // Center dark tie & placket with crisp highlight
      ctx.strokeStyle = '#121622'; ctx.lineWidth = 5;
      ctx.fillStyle = '#182234';
      ctx.beginPath();
      ctx.moveTo(244, 60); ctx.lineTo(268, 60); ctx.lineTo(274, 410); ctx.lineTo(256, 452); ctx.lineTo(238, 410);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#384b68'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(252, 82); ctx.lineTo(250, 390); ctx.stroke();
      // Buttoned chest pockets with pointed flaps & buttons
      ctx.strokeStyle = '#121622'; ctx.lineWidth = 5;
      [170, 284].forEach((px) => {
        ctx.fillStyle = archetype === 'boss' ? '#13203e' : (isPolice ? '#3974b0' : '#26497a');
        ctx.fillRect(px, 198, 58, 76);
        ctx.strokeRect(px, 198, 58, 76);
        ctx.beginPath(); ctx.moveTo(px, 198); ctx.lineTo(px + 29, 226); ctx.lineTo(px + 58, 198); ctx.stroke();
        ctx.fillStyle = isPolice ? '#e2eef8' : '#ffd54f'; ctx.beginPath(); ctx.arc(px + 29, 219, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      // Crisp patch above left chest pocket
      ctx.fillStyle = '#141e30'; ctx.fillRect(278, 150, 76, 28); ctx.strokeRect(278, 150, 76, 28);
      ctx.fillStyle = isPolice ? '#80e5ff' : '#ffe066'; ctx.font = 'bold 14px "Chakra Petch", sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(isPolice ? 'POLICE' : 'SECURITY', 316, 169);
      // Gleaming shield badge on right chest
      ctx.fillStyle = isPolice ? '#dce8f5' : '#ffd54f';
      ctx.beginPath();
      ctx.moveTo(199, 142); ctx.lineTo(218, 154); ctx.lineTo(214, 184); ctx.lineTo(199, 195); ctx.lineTo(184, 184); ctx.lineTo(180, 154);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = isPolice ? '#ffffff' : '#fff59d'; ctx.beginPath(); ctx.arc(199, 167, 7, 0, Math.PI * 2); ctx.fill();
      // Back print
      ctx.fillStyle = isPolice ? '#ffffff' : '#ffe066'; ctx.font = 'bold 28px "Chakra Petch", sans-serif';
      ctx.fillText(isPolice ? 'POLICE' : 'SECURITY', 32, 195); ctx.fillText(isPolice ? 'POLICE' : 'SECURITY', 480, 195);
    }
  });
}

// Comic Trouser Crease & Seam Texture + Guard Shoulder Patch Sleeve Texture!
function makePantsTexture(baseHex, stripeHex) {
  return makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = baseHex; ctx.fillRect(0, 0, w, h);
    // Subtle woven fabric texture
    for (let i = 0; i < 400; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(10,14,22,0.10)';
      ctx.fillRect((i * 41) % w, (i * 79) % h, 2, 4);
    }
    // Crisp inked vertical trouser pleat & side seam stripe!
    ctx.strokeStyle = stripeHex; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(64, 0); ctx.lineTo(64, h); ctx.moveTo(192, 0); ctx.lineTo(192, h); ctx.stroke();
    ctx.strokeStyle = 'rgba(238, 230, 212, 0.35)'; ctx.lineWidth = 3;
    ctx.setLineDash([7, 5]);
    ctx.beginPath(); ctx.moveTo(71, 0); ctx.lineTo(71, h); ctx.moveTo(185, 0); ctx.lineTo(185, h); ctx.stroke();
    ctx.setLineDash([]);
    // Knee / thigh comic fold hatching lines
    ctx.strokeStyle = 'rgba(14, 18, 28, 0.42)'; ctx.lineWidth = 4;
    [[30, 86, 88, 72], [150, 92, 210, 76], [42, 178, 96, 166], [162, 184, 218, 170]].forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    });
  });
}

function makeSleeveTexture(archetype) {
  return makeCanvasTex(256, 256, (ctx, w, h) => {
    const col = {
      jack: '#f5f7fb', granny: '#c9ae8c', pajama: '#c8af8c', brute: '#e8b38d',
      fatty: '#e55c2e', hotdogger: '#e53935', skewer: '#f5f7fa', janitor: '#3d6ea8',
      workerLadder: '#3f6896', workerDrill: '#344c68', oldman: '#f6efe0', umbrellaWoman: '#1f6f78',
      businessman: '#253244', trainBoss: '#d8e4f0', scooterBro: '#00bfa5', barista: '#f8fafc',
      receptionist: '#c2185b', intern: '#eef2f6', towerBoss: '#991b2e', ceoBoss: '#1b1d28',
      delivery: '#d82c2c', tactical: '#24344c', boss: '#192b52', police: '#4888c8'
    }[archetype] || '#2f5992';
    ctx.fillStyle = col; ctx.fillRect(0, 0, w, h);
    // Inked cloth crease lines around sleeve
    ctx.strokeStyle = archetype === 'jack' ? '#6d7e96' : (archetype === 'brute' ? '#b87e58' : '#141d2e'); ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(20, 180); ctx.lineTo(110, 164); ctx.moveTo(140, 166); ctx.lineTo(235, 182); ctx.stroke();
    if (archetype !== 'brute') {
      ctx.fillStyle = archetype === 'jack' ? '#cad5e4' : 'rgba(16, 24, 34, 0.18)';
      ctx.fillRect(0, 211, w, 38);
      ctx.fillStyle = 'rgba(250, 247, 238, 0.45)';
      ctx.fillRect(0, 214, w, 4);
      ctx.strokeStyle = 'rgba(23, 32, 46, 0.42)'; ctx.lineWidth = 3;
      ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(0, 237); ctx.lineTo(w, 237); ctx.stroke();
      ctx.setLineDash([]);
    }
    // Gold/silver-trimmed Shoulder Emblem Patch on Guard/Heavy/Boss/Police sleeves!
    if (archetype === 'guard' || archetype === 'heavy' || archetype === 'boss' || archetype === 'police') {
      [64, 192].forEach((cx) => {
        ctx.fillStyle = '#182338';
        ctx.beginPath();
        ctx.moveTo(cx, 62); ctx.lineTo(cx + 28, 76); ctx.lineTo(cx + 22, 128); ctx.lineTo(cx, 142); ctx.lineTo(cx - 22, 128); ctx.lineTo(cx - 28, 76);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = archetype === 'police' ? '#dce8f5' : '#ffd54f'; ctx.lineWidth = 6; ctx.stroke();
        ctx.fillStyle = archetype === 'police' ? '#80e5ff' : '#ffd54f'; ctx.beginPath(); ctx.arc(cx, 98, 9, 0, Math.PI * 2); ctx.fill();
      });
    }
  });
}

const torsoTexCache = {};
const pantsTexCache = {};
const sleeveTexCache = {};
const pantsCols = {
  jack: ['#525864', '#2e333c'],
  guard: ['#243754', '#141e30'],
  tactical: ['#222e3e', '#121822'],
  heavy: ['#21324c', '#131d2e'],
  boss: ['#192238', '#0d1220'],
  granny: ['#6c4b6e', '#462c48'],
  pajama: ['#8fb8df', '#f4f8fc'],
  brute: ['#828b96', '#4a525c'],
  janitor: ['#485462', '#262e38'],
  delivery: ['#22385c', '#121e34'],
  fatty: ['#3c6296', '#213a5e'],
  police: ['#1c2b44', '#0e1626'],
  hotdogger: ['#343c48', '#1c222a'],
  skewer: ['#423832', '#221c18'],
  workerLadder: ['#3a5678', '#1e2e44'],
  workerDrill: ['#2e425a', '#162230'],
  oldman: ['#5a4d3c', '#32291e'],
  umbrellaWoman: ['#1c3038', '#0e181e'],
  businessman: ['#1d2634', '#0e131b'],
  trainBoss: ['#1d293e', '#0c121e'],
  scooterBro: ['#263238', '#00e5ff'],
  barista: ['#202630', '#10141c'],
  receptionist: ['#3b1228', '#1e0814'],
  intern: ['#384252', '#1c222c'],
  towerBoss: ['#1a1014', '#ffd54f'],
  ceoBoss: ['#161822', '#d4a644']
};
['jack', 'guard', 'tactical', 'heavy', 'boss', 'granny', 'pajama', 'brute', 'janitor', 'delivery', 'fatty', 'police', 'hotdogger', 'skewer', 'workerLadder', 'workerDrill', 'oldman', 'umbrellaWoman', 'businessman', 'trainBoss', 'scooterBro', 'barista', 'receptionist', 'intern', 'towerBoss', 'ceoBoss'].forEach((a) => {
  torsoTexCache[a] = makeTorsoTexture(a);
  pantsTexCache[a] = makePantsTexture(pantsCols[a][0], pantsCols[a][1]);
  sleeveTexCache[a] = makeSleeveTexture(a);
});

// High-Craft Reactive Comic Portraits for HUD (reacts to idle / fight / hit / hurt / defeated!)
const portraitCacheKey = {};
function drawPortrait(canvasId, type, expr = 'idle') {
  const key = `${type}:${expr}`;
  if (portraitCacheKey[canvasId] === key) return;
  portraitCacheKey[canvasId] = key;

  const c = document.getElementById(canvasId);
  if (!c) return;
  const ctx = c.getContext('2d');
  const w = c.width, h = c.height;
  ctx.clearRect(0, 0, w, h);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';

  // Dynamic arcade portrait backdrop matching expression state!
  const bg = ctx.createLinearGradient(0, 0, w, h);
  if (expr === 'defeated') { bg.addColorStop(0, '#3e4756'); bg.addColorStop(1, '#181c24'); }
  else if (expr === 'hurt') { bg.addColorStop(0, '#d84336'); bg.addColorStop(1, '#581212'); }
  else if (expr === 'hit') { bg.addColorStop(0, '#ffb732'); bg.addColorStop(1, '#c84b14'); }
  else if (type === 'jack') { bg.addColorStop(0, '#78b8e8'); bg.addColorStop(1, '#2f5887'); }
  else if (type === 'boss' || type === 'trainBoss' || type === 'towerBoss' || type === 'ceoBoss') { bg.addColorStop(0, '#c94326'); bg.addColorStop(1, '#4a140d'); }
  else if (type === 'tactical') { bg.addColorStop(0, '#5d7382'); bg.addColorStop(1, '#24313d'); }
  else { bg.addColorStop(0, '#69849e'); bg.addColorStop(1, '#2d4158'); }
  ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

  // Action speed lines during fight / hit / hurt
  ctx.fillStyle = (expr === 'fight' || expr === 'hit') ? 'rgba(255,248,180,0.22)' : 'rgba(255,255,255,0.12)';
  ctx.beginPath(); ctx.moveTo(0, 24); ctx.lineTo(w, 0); ctx.lineTo(w, 28); ctx.lineTo(0, 56); ctx.closePath(); ctx.fill();
  if (expr === 'hit' || expr === 'fight') {
    ctx.beginPath(); ctx.moveTo(0, 74); ctx.lineTo(w, 42); ctx.lineTo(w, 58); ctx.lineTo(0, 94); ctx.closePath(); ctx.fill();
  }

  const ink = '#141822';
  ctx.strokeStyle = ink;

  // Shoulders & Uniform / Shirt
  ctx.lineWidth = 4;
  const shirtCol = {
    jack: '#f5f8fc', granny: '#c9ae8c', pajama: '#c8af8c', brute: '#e8b38d',
    fatty: '#e55c2e', hotdogger: '#f8fafc', skewer: '#d84315', janitor: '#d9ef32',
    workerLadder: '#f56a1c', workerDrill: '#344c68', oldman: '#4e6844', umbrellaWoman: '#1f6f78',
    businessman: '#253244', trainBoss: '#1e2c44', scooterBro: '#1e2634', barista: '#147a4b',
    receptionist: '#c2185b', intern: '#eef2f6', towerBoss: '#991b2e', ceoBoss: '#1b1d28',
    delivery: '#d82c2c', tactical: '#d4f034', boss: '#1c2f57', police: '#4888c8'
  }[type] || '#315991';
  ctx.fillStyle = shirtCol;
  ctx.beginPath();
  ctx.moveTo(6, h); ctx.quadraticCurveTo(14, 94, 42, 88); ctx.lineTo(86, 88); ctx.quadraticCurveTo(114, 94, 122, h);
  ctx.closePath(); ctx.fill(); ctx.stroke();

  // Shirt collar & tie
  if (type === 'jack') {
    ctx.fillStyle = '#dde5ef';
    ctx.beginPath(); ctx.moveTo(42, 88); ctx.lineTo(64, 110); ctx.lineTo(86, 88); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e52b2b';
    ctx.beginPath(); ctx.moveTo(57, 102); ctx.lineTo(71, 102); ctx.lineTo(74, h); ctx.lineTo(54, h); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (type === 'fatty') {
    ctx.fillStyle = '#fff3dc';
    ctx.fillRect(36, 98, 56, 14); ctx.strokeRect(36, 98, 56, 14);
  } else if (type === 'brute') {
    ctx.fillStyle = '#f4f6f9';
    ctx.beginPath(); ctx.moveTo(30, 88); ctx.lineTo(44, 88); ctx.quadraticCurveTo(64, 114, 84, 88); ctx.lineTo(98, 88); ctx.lineTo(98, h); ctx.lineTo(30, h); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (type === 'granny') {
    ctx.fillStyle = '#f5eedc';
    ctx.beginPath(); ctx.moveTo(48, 88); ctx.lineTo(64, 114); ctx.lineTo(80, 88); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (type === 'pajama') {
    ctx.fillStyle = '#ecc09d';
    ctx.beginPath(); ctx.moveTo(48, 88); ctx.lineTo(64, 120); ctx.lineTo(80, 88); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (type === 'granny') {
    // Silver hair & colorful curlers + wire glasses on portrait!
    ctx.strokeStyle = '#181e28'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(50, 54, 10, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(78, 54, 10, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#d4dbe4';
    ctx.beginPath(); ctx.arc(42, 28, 13, 0, Math.PI * 2); ctx.arc(64, 22, 15, 0, Math.PI * 2); ctx.arc(86, 28, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff80ab';
    roundRect(ctx, 40, 14, 14, 10, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#4fc3f7';
    roundRect(ctx, 70, 14, 14, 10, 4); ctx.fill(); ctx.stroke();
  } else if (type === 'pajama') {
    // Messy tousled bedhead spikes
    ctx.fillStyle = '#5c402c';
    ctx.beginPath();
    ctx.moveTo(30, 42); ctx.lineTo(24, 20); ctx.lineTo(44, 24); ctx.lineTo(56, 8); ctx.lineTo(68, 22);
    ctx.lineTo(86, 10); ctx.lineTo(98, 24); ctx.lineTo(100, 42); ctx.quadraticCurveTo(64, 30, 30, 42);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (type === 'fatty') {
    ctx.fillStyle = '#fff3dc';
    ctx.fillRect(36, 98, 56, 14); ctx.strokeRect(36, 98, 56, 14);
  } else if (type === 'brute' || type === 'fatty') {
    // Short dark receding hairline
    ctx.fillStyle = '#3c2618';
    ctx.beginPath();
    ctx.moveTo(34, 42); ctx.quadraticCurveTo(38, 16, 64, 18); ctx.quadraticCurveTo(90, 16, 94, 42);
    ctx.quadraticCurveTo(78, 30, 64, 35); ctx.quadraticCurveTo(50, 30, 34, 42);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (type === 'janitor') {
    ctx.fillStyle = '#3d6ea8'; ctx.fillRect(48, 88, 32, 40); ctx.strokeRect(48, 88, 32, 40);
  } else if (type === 'delivery') {
    ctx.fillStyle = '#243a62'; ctx.fillRect(46, 88, 36, 40); ctx.strokeRect(46, 88, 36, 40);
  } else if (type === 'hotdogger') {
    ctx.fillStyle = '#e53935'; ctx.fillRect(46, 88, 36, 40); ctx.strokeRect(46, 88, 36, 40);
  } else if (type === 'skewer') {
    ctx.fillStyle = '#fff59d'; ctx.fillRect(46, 94, 36, 20); ctx.strokeRect(46, 94, 36, 20);
  } else if (type === 'workerLadder') {
    ctx.fillStyle = '#3f6896'; ctx.fillRect(48, 88, 32, 40); ctx.strokeRect(48, 88, 32, 40);
  } else if (type === 'workerDrill') {
    ctx.fillStyle = '#ff9800'; ctx.fillRect(78, 96, 12, 24); ctx.strokeRect(78, 96, 12, 24);
  } else if (type === 'oldman') {
    ctx.fillStyle = '#f6efe0'; ctx.beginPath(); ctx.moveTo(46, 88); ctx.lineTo(64, 114); ctx.lineTo(82, 88); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#a82832'; ctx.fillRect(54, 92, 20, 10); ctx.strokeRect(54, 92, 20, 10);
  } else if (type === 'umbrellaWoman') {
    ctx.fillStyle = '#d63242'; ctx.beginPath(); ctx.moveTo(48, 88); ctx.lineTo(64, 118); ctx.lineTo(80, 88); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (type === 'businessman') {
    ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.moveTo(46, 88); ctx.lineTo(64, 118); ctx.lineTo(82, 88); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#d62828'; ctx.fillRect(59, 96, 10, 32); ctx.strokeRect(59, 96, 10, 32);
  } else if (type === 'trainBoss') {
    ctx.fillStyle = '#d8e4f0'; ctx.beginPath(); ctx.moveTo(44, 88); ctx.lineTo(64, 120); ctx.lineTo(84, 88); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd54f'; ctx.beginPath(); ctx.arc(92, 108, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (type === 'scooterBro') {
    ctx.fillStyle = '#00bfa5'; ctx.fillRect(46, 88, 36, 40); ctx.strokeRect(46, 88, 36, 40);
  } else if (type === 'barista') {
    ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.moveTo(46, 88); ctx.lineTo(64, 114); ctx.lineTo(82, 88); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (type === 'receptionist') {
    ctx.fillStyle = '#fff5f8'; ctx.beginPath(); ctx.moveTo(46, 88); ctx.lineTo(64, 118); ctx.lineTo(82, 88); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (type === 'intern') {
    ctx.fillStyle = '#e53935'; ctx.fillRect(59, 96, 10, 32); ctx.strokeRect(59, 96, 10, 32);
  } else if (type === 'towerBoss') {
    ctx.fillStyle = '#ffd54f'; ctx.beginPath(); ctx.arc(46, 106, 6, 0, Math.PI * 2); ctx.arc(82, 106, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (type === 'ceoBoss') {
    ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.moveTo(44, 88); ctx.lineTo(64, 118); ctx.lineTo(84, 88); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#dc2626'; ctx.fillRect(58, 96, 12, 32); ctx.strokeRect(58, 96, 12, 32);
  } else if (type === 'tactical') {
    ctx.fillStyle = '#24344c';
    ctx.fillRect(46, 88, 36, 40); ctx.strokeRect(46, 88, 36, 40);
  } else {
    ctx.fillStyle = '#1b2538';
    ctx.beginPath(); ctx.moveTo(58, 96); ctx.lineTo(70, 96); ctx.lineTo(72, h); ctx.lineTo(56, h); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd54f';
    ctx.beginPath(); ctx.arc(92, 112, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Neck with shadow
  const skin = type === 'tactical' ? '#9b643c' : '#f2be97';
  const skinShad = type === 'tactical' ? '#704122' : '#cf8e66';
  ctx.fillStyle = skin;
  roundRect(ctx, 49, 70, 30, 28, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = skinShad;
  ctx.beginPath(); ctx.moveTo(49, 76); ctx.lineTo(79, 76); ctx.lineTo(79, 89); ctx.lineTo(49, 84); ctx.closePath(); ctx.fill();

  // Ears
  ctx.fillStyle = skin;
  ctx.beginPath(); ctx.ellipse(34, 58, 6.5, 10.5, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(94, 58, 6.5, 10.5, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  // Sculpted Realistic Heroic Comic Head (sharp angular jaw & chin!)
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.moveTo(36, 42);
  ctx.quadraticCurveTo(36, 18, 64, 18);
  ctx.quadraticCurveTo(92, 18, 92, 42);
  ctx.lineTo(90, 65);
  ctx.lineTo(76, 84);
  ctx.lineTo(64, 89);
  ctx.lineTo(52, 84);
  ctx.lineTo(38, 65);
  ctx.closePath();
  ctx.fill();

  // Cel shadow on left side of face
  ctx.fillStyle = skinShad;
  ctx.globalAlpha = 0.55;
  ctx.beginPath();
  ctx.moveTo(36, 42); ctx.lineTo(47, 42); ctx.lineTo(48, 74); ctx.lineTo(64, 88); ctx.lineTo(52, 84); ctx.lineTo(38, 65);
  ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 1.0;
  ctx.stroke();

  // Tactical beard
  if (type === 'tactical') {
    ctx.fillStyle = '#1b1a1f';
    ctx.beginPath();
    ctx.moveTo(39, 64); ctx.lineTo(52, 84); ctx.lineTo(64, 89); ctx.lineTo(76, 84); ctx.lineTo(89, 64);
    ctx.lineTo(83, 72); ctx.lineTo(64, 79); ctx.lineTo(45, 72); ctx.closePath(); ctx.fill();
  }

  // Bruise & sweat drop on portrait when hurt or defeated!
  if (expr === 'hurt' || expr === 'defeated') {
    ctx.fillStyle = 'rgba(138, 42, 68, 0.42)';
    ctx.beginPath(); ctx.ellipse(47, 65, 8, 4.5, -0.2, 0, Math.PI * 2); ctx.fill();
    if (expr === 'hurt') {
      ctx.fillStyle = '#7ce2ff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(86, 40); ctx.quadraticCurveTo(91, 49, 86, 51); ctx.quadraticCurveTo(81, 49, 86, 40); ctx.closePath();
      ctx.fill(); ctx.stroke();
    }
  }

  // Eyes & Brows reactive to 5 expressions!
  if (type === 'boss' || type === 'ceoBoss' || type === 'scooterBro') {
    ctx.fillStyle = type === 'ceoBoss' ? '#2a1808' : '#141926';
    ctx.strokeStyle = type === 'ceoBoss' ? '#ffd54f' : (type === 'scooterBro' ? '#00e5ff' : ink);
    roundRect(ctx, 40, 48, 22, 13, 3); ctx.fill(); ctx.stroke();
    roundRect(ctx, 66, 48, 22, 13, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = type === 'ceoBoss' ? '#ffe082' : (type === 'scooterBro' ? '#ff4081' : '#6ce2ff');
    ctx.fillRect(45, 51, 8, 4); ctx.fillRect(71, 51, 8, 4);
  } else if (expr === 'hurt') {
    ctx.strokeStyle = ink; ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(42, 49); ctx.lineTo(57, 54); ctx.lineTo(42, 58);
    ctx.moveTo(86, 49); ctx.lineTo(71, 54); ctx.lineTo(86, 58);
    ctx.stroke();
    ctx.strokeStyle = type === 'jack' ? '#4a2614' : '#181c26'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(40, 47); ctx.lineTo(59, 43); ctx.moveTo(88, 47); ctx.lineTo(69, 43); ctx.stroke();
  } else if (expr === 'defeated') {
    ctx.strokeStyle = ink; ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(44, 48); ctx.lineTo(56, 58); ctx.moveTo(56, 48); ctx.lineTo(44, 58);
    ctx.moveTo(72, 48); ctx.lineTo(84, 58); ctx.moveTo(84, 48); ctx.lineTo(72, 58);
    ctx.stroke();
  } else {
    ctx.lineWidth = 2.4;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(41, 49); ctx.lineTo(59, 51); ctx.lineTo(57, 57); ctx.lineTo(43, 56); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(87, 49); ctx.lineTo(69, 51); ctx.lineTo(71, 57); ctx.lineTo(85, 56); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#151924';
    ctx.beginPath(); ctx.arc(52, 53.5, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(76, 53.5, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(50, 51.5, 2, 2); ctx.fillRect(74, 51.5, 2, 2);
    ctx.lineWidth = 4.4;
    ctx.strokeStyle = type === 'jack' ? '#4a2614' : '#181c26';
    const bDrop = (expr === 'fight' || expr === 'hit') ? 3 : 0;
    ctx.beginPath();
    ctx.moveTo(39, 44); ctx.lineTo(60, 49 + bDrop);
    ctx.moveTo(89, expr === 'hit' ? 41 : 44); ctx.lineTo(68, 49 + bDrop);
    ctx.stroke();
  }

  // Nose & Reactive Mouth / Mustache
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(64, 54); ctx.lineTo(67, 64); ctx.lineTo(61, 66); ctx.stroke();

  if (type === 'trainBoss') {
    // Full rugged sculpted beard + thick handlebar mustache on Driver Boss portrait!
    ctx.fillStyle = '#2d2422';
    ctx.beginPath();
    ctx.moveTo(31, 58); ctx.quadraticCurveTo(32, 92, 64, 96); ctx.quadraticCurveTo(96, 92, 97, 58);
    ctx.lineTo(88, 66); ctx.quadraticCurveTo(64, 60, 40, 66);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#68625e';
    ctx.beginPath(); ctx.moveTo(46, 72); ctx.quadraticCurveTo(64, 65, 82, 72); ctx.quadraticCurveTo(64, 78, 46, 72); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (type === 'heavy' || type === 'boss' || type === 'oldman' || type === 'towerBoss') {
    ctx.fillStyle = type === 'oldman' ? '#e8edf5' : (type === 'towerBoss' ? '#362119' : (type === 'boss' ? '#454e59' : '#4a2c1d'));
    ctx.beginPath();
    ctx.moveTo(48, 75); ctx.quadraticCurveTo(64, 67, 80, 75); ctx.quadraticCurveTo(64, 79, 48, 75);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (expr === 'fight') {
    ctx.fillStyle = '#751b22';
    roundRect(ctx, 53, 71, 22, 11, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.fillRect(56, 72, 16, 4);
  } else if (expr === 'hit') {
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(52, 74); ctx.quadraticCurveTo(66, 72, 78, 69); ctx.quadraticCurveTo(75, 79, 64, 80); ctx.quadraticCurveTo(54, 79, 52, 74); ctx.closePath();
    ctx.fill(); ctx.stroke();
  } else if (expr === 'hurt') {
    ctx.fillStyle = '#ffffff';
    roundRect(ctx, 52, 72, 24, 9, 3); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(53, 76.5); ctx.lineTo(75, 76.5); ctx.stroke();
  } else if (expr === 'defeated') {
    ctx.fillStyle = '#5c1920';
    ctx.beginPath(); ctx.ellipse(64, 77, 8, 5, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else {
    ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(54, 75); ctx.quadraticCurveTo(64, 73, 74, 74); ctx.stroke();
  }

  // Hair + Stylish Charcoal/Crimson Fedora Hat (Jack) or Peaked Cap / Helmet (Enemies)
  ctx.lineWidth = 3.4;
  if (type === 'jack') {
    // Tousled brown comic hair framing temples under the hat brim
    ctx.fillStyle = '#6e3d22';
    ctx.beginPath();
    ctx.moveTo(32, 54); ctx.lineTo(31, 36); ctx.lineTo(44, 34); ctx.lineTo(39, 46);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(96, 54); ctx.lineTo(97, 36); ctx.lineTo(84, 34); ctx.lineTo(89, 46);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Pinched-crown charcoal fedora hat!
    ctx.fillStyle = '#38414f';
    ctx.beginPath();
    ctx.moveTo(27, 34); ctx.lineTo(35, 11); ctx.lineTo(54, 15); ctx.lineTo(64, 10);
    ctx.lineTo(74, 15); ctx.lineTo(93, 11); ctx.lineTo(101, 34);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Crimson ribbon hatband matching Jack's red tie
    ctx.fillStyle = '#d92626';
    ctx.fillRect(29, 25, 70, 9);
    ctx.strokeRect(29, 25, 70, 9);
    // Curved stylish fedora brim
    ctx.fillStyle = '#2d3542';
    ctx.beginPath();
    ctx.moveTo(14, 38); ctx.quadraticCurveTo(64, 28, 114, 38);
    ctx.quadraticCurveTo(64, 44, 14, 38);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (type === 'granny') {
    // Silver hair & colorful curlers + wire glasses on portrait!
    ctx.strokeStyle = '#181e28'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(50, 54, 10, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(78, 54, 10, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#d4dbe4';
    ctx.beginPath(); ctx.arc(42, 28, 13, 0, Math.PI * 2); ctx.arc(64, 22, 15, 0, Math.PI * 2); ctx.arc(86, 28, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ff80ab';
    roundRect(ctx, 40, 14, 14, 10, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#4fc3f7';
    roundRect(ctx, 70, 14, 14, 10, 4); ctx.fill(); ctx.stroke();
  } else if (type === 'pajama') {
    // Messy tousled bedhead spikes
    ctx.fillStyle = '#5c402c';
    ctx.beginPath();
    ctx.moveTo(30, 42); ctx.lineTo(24, 20); ctx.lineTo(44, 24); ctx.lineTo(56, 8); ctx.lineTo(68, 22);
    ctx.lineTo(86, 10); ctx.lineTo(98, 24); ctx.lineTo(100, 42); ctx.quadraticCurveTo(64, 30, 30, 42);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (type === 'fatty') {
    ctx.fillStyle = '#fff3dc';
    ctx.fillRect(36, 98, 56, 14); ctx.strokeRect(36, 98, 56, 14);
  } else if (type === 'brute' || type === 'fatty') {
    // Short dark receding hairline
    ctx.fillStyle = '#3c2618';
    ctx.beginPath();
    ctx.moveTo(34, 42); ctx.quadraticCurveTo(38, 16, 64, 18); ctx.quadraticCurveTo(90, 16, 94, 42);
    ctx.quadraticCurveTo(78, 30, 64, 35); ctx.quadraticCurveTo(50, 30, 34, 42);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (type === 'janitor') {
    ctx.fillStyle = '#4f3524';
    ctx.beginPath();
    ctx.moveTo(32, 42); ctx.quadraticCurveTo(36, 16, 64, 18); ctx.quadraticCurveTo(92, 16, 96, 42);
    ctx.quadraticCurveTo(78, 30, 64, 34); ctx.quadraticCurveTo(50, 30, 32, 42);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (type === 'delivery' || type === 'hotdogger') {
    // Red vendor / courier cap!
    ctx.fillStyle = '#d82c2c';
    ctx.beginPath();
    ctx.moveTo(28, 38); ctx.quadraticCurveTo(34, 12, 64, 12); ctx.quadraticCurveTo(94, 12, 100, 38);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#b41e1e';
    ctx.beginPath(); ctx.ellipse(68, 38, 38, 8, 0.05, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd54f';
    ctx.fillRect(56, 18, 16, 12); ctx.strokeRect(56, 18, 16, 12);
  } else if (type === 'skewer') {
    // Tall puffy white chef toque hat!
    ctx.fillStyle = '#f5f7fa';
    ctx.fillRect(36, 20, 56, 20); ctx.strokeRect(36, 20, 56, 20);
    ctx.beginPath(); ctx.arc(46, 18, 13, 0, Math.PI * 2); ctx.arc(64, 15, 16, 0, Math.PI * 2); ctx.arc(82, 18, 13, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
  } else if (type === 'workerLadder' || type === 'workerDrill') {
    // Bright construction hard hat!
    ctx.fillStyle = type === 'workerLadder' ? '#ffd528' : '#ff7b24';
    ctx.beginPath();
    ctx.moveTo(26, 38); ctx.quadraticCurveTo(32, 10, 64, 10); ctx.quadraticCurveTo(96, 10, 102, 38);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = type === 'workerLadder' ? '#e6b800' : '#d85c10';
    ctx.beginPath(); ctx.ellipse(64, 38, 42, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (type === 'oldman') {
    // Silver hair & wire spectacles on portrait!
    ctx.strokeStyle = '#b89444'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(50, 54, 10, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(78, 54, 10, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#e0e6ef';
    ctx.beginPath(); ctx.arc(36, 36, 11, 0, Math.PI * 2); ctx.arc(92, 36, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (type === 'umbrellaWoman') {
    // Stylish auburn bob hairstyle!
    ctx.fillStyle = '#6c2c24';
    ctx.beginPath();
    ctx.moveTo(26, 66); ctx.quadraticCurveTo(26, 12, 64, 12); ctx.quadraticCurveTo(102, 12, 102, 66);
    ctx.lineTo(90, 42); ctx.quadraticCurveTo(64, 28, 38, 42);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (type === 'businessman') {
    // Executive swept-back dark hair
    ctx.fillStyle = '#221c1a';
    ctx.beginPath();
    ctx.moveTo(28, 48); ctx.quadraticCurveTo(30, 12, 64, 12); ctx.quadraticCurveTo(98, 12, 100, 48);
    ctx.lineTo(90, 32); ctx.quadraticCurveTo(64, 22, 38, 32);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (type === 'trainBoss') {
    // Classic Train Engineer Peaked Cap with winged gold crest!
    ctx.fillStyle = '#1e3a5f';
    ctx.beginPath(); ctx.moveTo(22, 35); ctx.lineTo(28, 10); ctx.lineTo(100, 10); ctx.lineTo(106, 35); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#141922';
    ctx.beginPath(); ctx.ellipse(64, 37, 38, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(46, 18, 36, 10); ctx.strokeRect(46, 18, 36, 10);
  } else if (type === 'scooterBro') {
    // Backwards neon cap
    ctx.fillStyle = '#ff4081';
    ctx.beginPath(); ctx.moveTo(28, 38); ctx.quadraticCurveTo(32, 12, 64, 12); ctx.quadraticCurveTo(96, 12, 100, 38); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00e5ff'; ctx.fillRect(76, 26, 38, 10); ctx.strokeRect(76, 26, 38, 10);
  } else if (type === 'barista') {
    // Quirky knit coffee beanie
    ctx.fillStyle = '#d97706';
    ctx.beginPath(); ctx.moveTo(26, 40); ctx.quadraticCurveTo(32, 6, 64, 8); ctx.quadraticCurveTo(96, 6, 102, 40); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#b45309'; ctx.fillRect(26, 28, 76, 12); ctx.strokeRect(26, 28, 76, 12);
  } else if (type === 'receptionist') {
    // Towering beehive hair bun + cat-eye glasses highlight
    ctx.fillStyle = '#4a1c1a';
    ctx.beginPath(); ctx.ellipse(64, 22, 34, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#d81b60'; ctx.lineWidth = 2.6;
    ctx.strokeRect(39, 47, 22, 12); ctx.strokeRect(67, 47, 22, 12);
  } else if (type === 'intern') {
    // Frazzled messy hair + sweatband
    ctx.fillStyle = '#6c4228';
    ctx.beginPath(); ctx.moveTo(28, 36); ctx.lineTo(36, 10); ctx.lineTo(54, 20); ctx.lineTo(66, 6); ctx.lineTo(82, 20); ctx.lineTo(98, 12); ctx.lineTo(100, 36); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff'; ctx.fillRect(32, 26, 64, 10); ctx.strokeRect(32, 26, 64, 10);
  } else if (type === 'towerBoss') {
    // Gold pillbox concierge cap
    ctx.fillStyle = '#991b2e'; ctx.fillRect(34, 12, 60, 24); ctx.strokeRect(34, 12, 60, 24);
    ctx.fillStyle = '#ffd54f'; ctx.fillRect(32, 28, 64, 8); ctx.strokeRect(32, 28, 64, 8);
  } else if (type === 'ceoBoss') {
    // Gleaming silver-white billionaire pompadour!
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath(); ctx.moveTo(28, 42); ctx.quadraticCurveTo(24, 6, 74, 8); ctx.quadraticCurveTo(104, 10, 100, 42); ctx.lineTo(84, 30); ctx.lineTo(40, 34); ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (type === 'tactical') {
    ctx.fillStyle = '#263445';
    ctx.beginPath();
    ctx.moveTo(28, 44); ctx.quadraticCurveTo(30, 10, 64, 10); ctx.quadraticCurveTo(98, 10, 100, 44);
    ctx.lineTo(92, 36); ctx.lineTo(36, 36); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#4c627a';
    ctx.beginPath(); ctx.ellipse(54, 20, 14, 5, -0.2, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#223a60';
    ctx.beginPath();
    ctx.moveTo(24, 35); ctx.lineTo(30, 12); ctx.lineTo(98, 12); ctx.lineTo(104, 35);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#151a24';
    ctx.beginPath(); ctx.ellipse(64, 37, 36, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffd54f';
    ctx.beginPath();
    ctx.moveTo(64, 16); ctx.lineTo(72, 22); ctx.lineTo(69, 31); ctx.lineTo(59, 31); ctx.lineTo(56, 22);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
}

function drawMiniLifeIcon() {
  const c = document.getElementById('life-mini');
  if (!c) return;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 32, 32);
  ctx.strokeStyle = '#121620'; ctx.lineWidth = 2.2;
  ctx.fillStyle = '#f2be97';
  roundRect(ctx, 6, 10, 20, 18, 5); ctx.fill(); ctx.stroke();
  // Mini charcoal & red-band fedora hat on life icon!
  ctx.fillStyle = '#38414f';
  ctx.beginPath(); ctx.moveTo(5, 11); ctx.lineTo(8, 3); ctx.lineTo(24, 3); ctx.lineTo(27, 11); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#d92626'; ctx.fillRect(6, 8, 20, 3);
  ctx.fillStyle = '#2a323e'; ctx.fillRect(2, 10, 28, 3.5); ctx.strokeRect(2, 10, 28, 3.5);
  ctx.fillStyle = '#121620';
  ctx.fillRect(10, 16, 3, 3.5); ctx.fillRect(19, 16, 3, 3.5);
  ctx.beginPath(); ctx.moveTo(12, 23); ctx.lineTo(20, 23); ctx.stroke();
}

  DB.faceTexCache = faceTexCache;
  DB.torsoTexCache = torsoTexCache;
  DB.pantsTexCache = pantsTexCache;
  DB.sleeveTexCache = sleeveTexCache;
  DB.drawPortrait = drawPortrait;
  DB.drawMiniLifeIcon = drawMiniLifeIcon;
})(window.DailyBrawl);
