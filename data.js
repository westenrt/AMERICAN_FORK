var APP_DATA = {
  "scenes": [
    {
      "id": "0-img_front_door",
      "name": "IMG_FRONT_DOOR",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": 0.0016958664796966616,
        "pitch": 0.267538464012814,
        "fov": 1.5130536662237783
      },
      "linkHotspots": [
        {
          "yaw": -0.025007223602573347,
          "pitch": 0.7518767369266008,
          "rotation": 0,
          "target": "1-img_front_lobby"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-img_front_lobby",
      "name": "IMG_FRONT_LOBBY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": 0.03391732959338256,
        "pitch": 0.14613445513304946,
        "fov": 1.5130536662237783
      },
      "linkHotspots": [
        {
          "yaw": -1.4728786428461635,
          "pitch": 0.5429474253914996,
          "rotation": 0,
          "target": "2-img_first_room_hallway"
        },
        {
          "yaw": -2.954264611947945,
          "pitch": 0.5023588593019284,
          "rotation": 0,
          "target": "0-img_front_door"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-img_first_room_hallway",
      "name": "IMG_FIRST_ROOM_HALLWAY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": -0.6529085946731907,
        "pitch": 0.16636845661301436,
        "fov": 1.5130536662237783
      },
      "linkHotspots": [
        {
          "yaw": 1.6740973706050353,
          "pitch": 0.6136960276138126,
          "rotation": 0,
          "target": "1-img_front_lobby"
        },
        {
          "yaw": -0.04046844835381158,
          "pitch": 0.7723787923811098,
          "rotation": 0,
          "target": "3-img_first_room"
        },
        {
          "yaw": -1.5498088665860088,
          "pitch": 0.3327369132260394,
          "rotation": 0,
          "target": "4-img_second_room_hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-img_first_room",
      "name": "IMG_FIRST_ROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": 0.0033917329593400325,
        "pitch": 0.11241111933310499,
        "fov": 1.5130536662237783
      },
      "linkHotspots": [
        {
          "yaw": 0.9987756952639941,
          "pitch": 0.47992464711862937,
          "rotation": 0,
          "target": "2-img_first_room_hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-img_second_room_hallway",
      "name": "IMG_SECOND_ROOM_HALLWAY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": -0.7095624126329234,
        "pitch": 0.22661294350627692,
        "fov": 1.5130536662237783
      },
      "linkHotspots": [
        {
          "yaw": 0.0458013181767889,
          "pitch": 0.7551747894659329,
          "rotation": 0,
          "target": "5-img_second_room"
        },
        {
          "yaw": -1.5370611873449462,
          "pitch": 0.6946926517301684,
          "rotation": 0,
          "target": "6-img_snack_shot"
        },
        {
          "yaw": 1.6107494695549258,
          "pitch": 0.33796512961346536,
          "rotation": 0,
          "target": "2-img_first_room_hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-img_second_room",
      "name": "IMG_SECOND_ROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": 0.011871065357698996,
        "pitch": 0.19334712525295572,
        "fov": 1.5130536662237783
      },
      "linkHotspots": [
        {
          "yaw": 1.2404281063717288,
          "pitch": 0.5049881355025576,
          "rotation": 0,
          "target": "4-img_second_room_hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-img_snack_shot",
      "name": "IMG_SNACK_SHOT",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": -0.06105119326813302,
        "pitch": 0.2607937968528251,
        "fov": 1.5130536662237783
      },
      "linkHotspots": [
        {
          "yaw": -1.5954298647551521,
          "pitch": 0.6434564706837289,
          "rotation": 0,
          "target": "4-img_second_room_hallway"
        },
        {
          "yaw": 1.6484474028050515,
          "pitch": 0.7236253681073403,
          "rotation": 0,
          "target": "7-img_third_room_hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-img_third_room_hallway",
      "name": "IMG_THIRD_ROOM_HALLWAY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": -0.8385142038799298,
        "pitch": 0.14769166983643522,
        "fov": 1.5130536662237783
      },
      "linkHotspots": [
        {
          "yaw": 0.10545943008639824,
          "pitch": 0.8407730109377098,
          "rotation": 0,
          "target": "8-img_third_room"
        },
        {
          "yaw": 1.5820674724482577,
          "pitch": 0.7399604566294986,
          "rotation": 0,
          "target": "6-img_snack_shot"
        },
        {
          "yaw": -1.5319234577619056,
          "pitch": 0.44037558061704196,
          "rotation": 0,
          "target": "9-img_fourth_room_hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-img_third_room",
      "name": "IMG_THIRD_ROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": -0.0050875994390189305,
        "pitch": 0.3866942505059239,
        "fov": 1.5130536662237783
      },
      "linkHotspots": [
        {
          "yaw": 1.3836217892720182,
          "pitch": 0.49775395616340745,
          "rotation": 0,
          "target": "7-img_third_room_hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-img_fourth_room_hallway",
      "name": "IMG_FOURTH_ROOM_HALLWAY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": -0.022046264235683566,
        "pitch": 0.2720349087860967,
        "fov": 1.5130536662237783
      },
      "linkHotspots": [
        {
          "yaw": 0.017984887734847632,
          "pitch": 0.7004693575292684,
          "rotation": 0,
          "target": "10-img_fourth_room"
        },
        {
          "yaw": 1.5080347654193398,
          "pitch": 0.4530790821485162,
          "rotation": 0,
          "target": "7-img_third_room_hallway"
        },
        {
          "yaw": -2.119048732394429,
          "pitch": 0.43909129127269964,
          "rotation": 0,
          "target": "11-img_fifth_room"
        },
        {
          "yaw": -3.0712544775833273,
          "pitch": 0.40432290551896344,
          "rotation": 0,
          "target": "12-img_bathroom"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-img_fourth_room",
      "name": "IMG_FOURTH_ROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": -0.05935532678848254,
        "pitch": 0.39343891766589856,
        "fov": 1.5130536662237783
      },
      "linkHotspots": [
        {
          "yaw": 1.3120180524250955,
          "pitch": 0.5358668652465539,
          "rotation": 0,
          "target": "9-img_fourth_room_hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-img_fifth_room",
      "name": "IMG_FIFTH_ROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": 0.21537504291818266,
        "pitch": 0.18660245809297749,
        "fov": 1.5130536662237783
      },
      "linkHotspots": [
        {
          "yaw": 0.7674101168907335,
          "pitch": 0.5634832329544288,
          "rotation": 0,
          "target": "9-img_fourth_room_hallway"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-img_bathroom",
      "name": "IMG_BATHROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 2976,
      "initialViewParameters": {
        "yaw": -0.02374213071539444,
        "pitch": 0.3664602490259625,
        "fov": 1.5130536662237783
      },
      "linkHotspots": [
        {
          "yaw": -2.5786829919054632,
          "pitch": 0.48368834139375494,
          "rotation": 0,
          "target": "9-img_fourth_room_hallway"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "American Fork",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
