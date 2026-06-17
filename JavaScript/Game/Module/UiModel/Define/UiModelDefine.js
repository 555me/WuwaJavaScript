"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.roleSpecialCaseMap = exports.getUiModelCreateDataPreDefine = void 0;
const UIDecorationLoadComponent_1 = require("../UiModelComponent/Common/UIDecorationLoadComponent"),
    UiModelActorComponent_1 = require("../UiModelComponent/Common/UiModelActorComponent"),
    UiModelAnimationComponent_1 = require("../UiModelComponent/Common/UiModelAnimationComponent"),
    UiModelAnsControllerComponent_1 = require("../UiModelComponent/Common/UiModelAns/UiModelAnsControllerComponent"),
    UiModelBuffComponent_1 = require("../UiModelComponent/Common/UiModelBuffComponent"),
    UiModelControlRotateComponent_1 = require("../UiModelComponent/Common/UiModelControlRotateComponent"),
    UiModelDataComponent_1 = require("../UiModelComponent/Common/UiModelDataComponent"),
    UiModelEffectComponent_1 = require("../UiModelComponent/Common/UiModelEffectComponent"),
    UiModelFadeComponent_1 = require("../UiModelComponent/Common/UiModelFadeComponent"),
    UiModelInputDataComponent_1 = require("../UiModelComponent/Common/UiModelInputDataComponent"),
    UiModelLoadComponent_1 = require("../UiModelComponent/Common/UiModelLoadComponent"),
    UiModelLoadingIconComponent_1 = require("../UiModelComponent/Common/UiModelLoadingIconComponent"),
    UiModelRenderingMaterialComponent_1 = require("../UiModelComponent/Common/UiModelRenderingMaterialComponent"),
    UiModelRotateComponent_1 = require("../UiModelComponent/Common/UiModelRotateComponent"),
    UiModelTagComponent_1 = require("../UiModelComponent/Common/UiModelTagComponent"),
    UiAbyssDangoLoadComponent_1 = require("../UiModelComponent/Dango/Abyss/UiAbyssDangoLoadComponent"),
    UiDangoCollisionComponent_1 = require("../UiModelComponent/Dango/UiDangoCollisionComponent"),
    UiDangoDataComponent_1 = require("../UiModelComponent/Dango/UiDangoDataComponent"),
    UiDangoLoadComponent_1 = require("../UiModelComponent/Dango/UiDangoLoadComponent"),
    UiDangoMaterialChangeComponent_1 = require("../UiModelComponent/Dango/UiDangoMaterialChangeComponent"),
    UiDangoOddsComponent_1 = require("../UiModelComponent/Dango/UiDangoOddsComponent"),
    UiDangoStateMachineComponent_1 = require("../UiModelComponent/Dango/UiDangoStateMachineComponent"),
    UiHuluSkinDataComponent_1 = require("../UiModelComponent/Hulu/UiHuluSkinDataComponent"),
    UiMotorDataComponent_1 = require("../UiModelComponent/Motor/UiMotorDataComponent"),
    UiMotorDecorationComponent_1 = require("../UiModelComponent/Motor/UiMotorDecorationComponent"),
    UiMotorLoadComponent_1 = require("../UiModelComponent/Motor/UiMotorLoadComponent"),
    UiMotorRoleComponent_1 = require("../UiModelComponent/Motor/UiMotorRoleComponent"),
    UiMotorSoarWingComponent_1 = require("../UiModelComponent/Motor/UiMotorSoarWingComponent"),
    UiMotorStickerComponent_1 = require("../UiModelComponent/Motor/UiMotorStickerComponent"),
    UiFormationRoleDataComponent_1 = require("../UiModelComponent/Role/UiFormationRoleDataComponent"),
    UiFormationRoleLoadComponent_1 = require("../UiModelComponent/Role/UiFormationRoleLoadComponent"),
    UiRoleBuffComponent_1 = require("../UiModelComponent/Role/UiRoleBuffComponent"),
    UiRoleBuffPreviewComponent_1 = require("../UiModelComponent/Role/UiRoleBuffPreviewComponent"),
    UiRoleDataComponent_1 = require("../UiModelComponent/Role/UiRoleDataComponent"),
    UiRoleEyeHighLightComponent_1 = require("../UiModelComponent/Role/UiRoleEyeHighLightComponent"),
    UiRoleHuluComponent_1 = require("../UiModelComponent/Role/UiRoleHuluComponent"),
    UiRoleHuluLightSequenceComponent_1 = require("../UiModelComponent/Role/UiRoleHuluLightSequenceComponent"),
    UiRoleLoadComponent_1 = require("../UiModelComponent/Role/UiRoleLoadComponent"),
    UiRoleMorphComponent_1 = require("../UiModelComponent/Role/UiRoleMorphComponent"),
    UiRoleOrnamentComponent_1 = require("../UiModelComponent/Role/UiRoleOrnamentComponent"),
    UiRoleSpecialCaseComponent_1 = require("../UiModelComponent/Role/UiRoleSpecialCaseComponent"),
    UiRoleStateMachineComponent_1 = require("../UiModelComponent/Role/UiRoleStateMachineComponent"),
    UiRoleWeaponComponent_1 = require("../UiModelComponent/Role/UiRoleWeaponComponent"),
    UiWeaponBreachDaComponent_1 = require("../UiModelComponent/Weapon/UiWeaponBreachDaComponent"),
    UiWeaponDataComponent_1 = require("../UiModelComponent/Weapon/UiWeaponDataComponent"),
    UiModelCreateData_1 = require("../UiModelCreateData/UiModelCreateData");
let uiModelCreateDataPreDefine = void 0;
const getUiModelCreateDataPreDefine = () => uiModelCreateDataPreDefine = uiModelCreateDataPreDefine || {
    [0]: new UiModelCreateData_1.UiModelCreateData(0, 0, 0, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelEffectComponent_1.UiModelEffectComponent,
        UiModelRenderingMaterialComponent_1.UiModelRenderingMaterialComponent,
        UiModelAnsControllerComponent_1.UiModelAnsControllerComponent, UiRoleDataComponent_1
        .UiRoleDataComponent, UiRoleHuluComponent_1.UiRoleHuluComponent, UiRoleLoadComponent_1
        .UiRoleLoadComponent, UiRoleStateMachineComponent_1.UiRoleStateMachineComponent,
        UiModelTagComponent_1.UiModelTagComponent
    ]),
    1: new UiModelCreateData_1.UiModelCreateData(0, 0, 1, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelLoadingIconComponent_1
        .UiModelLoadingIconComponent, UiModelEffectComponent_1.UiModelEffectComponent,
        UiModelRenderingMaterialComponent_1.UiModelRenderingMaterialComponent,
        UiModelAnsControllerComponent_1.UiModelAnsControllerComponent, UiModelFadeComponent_1
        .UiModelFadeComponent, UiModelTagComponent_1.UiModelTagComponent, UiRoleDataComponent_1
        .UiRoleDataComponent, UiRoleLoadComponent_1.UiRoleLoadComponent, UiRoleStateMachineComponent_1
        .UiRoleStateMachineComponent, UiRoleWeaponComponent_1.UiRoleWeaponComponent, UiRoleHuluComponent_1
        .UiRoleHuluComponent, UiRoleEyeHighLightComponent_1.UiRoleEyeHighLightComponent,
        UiRoleHuluLightSequenceComponent_1.UiRoleHuluLightSequenceComponent, UiRoleBuffComponent_1
        .UiRoleBuffComponent, UiRoleMorphComponent_1.UiRoleMorphComponent, UiRoleOrnamentComponent_1
        .UiRoleOrnamentComponent, UiRoleSpecialCaseComponent_1.UiRoleSpecialCaseComponent
    ]),
    2: new UiModelCreateData_1.UiModelCreateData(1, 1, 2, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelLoadComponent_1.UiModelLoadComponent,
        UiModelEffectComponent_1.UiModelEffectComponent, UiModelRenderingMaterialComponent_1
        .UiModelRenderingMaterialComponent, UiModelAnsControllerComponent_1.UiModelAnsControllerComponent,
        UiWeaponDataComponent_1.UiWeaponDataComponent, UiWeaponBreachDaComponent_1.UiWeaponBreachDaComponent
    ]),
    3: new UiModelCreateData_1.UiModelCreateData(1, 1, 3, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelLoadComponent_1.UiModelLoadComponent,
        UiModelEffectComponent_1.UiModelEffectComponent, UiModelRenderingMaterialComponent_1
        .UiModelRenderingMaterialComponent, UiModelAnsControllerComponent_1.UiModelAnsControllerComponent,
        UiModelRotateComponent_1.UiModelRotateComponent, UiWeaponDataComponent_1.UiWeaponDataComponent,
        UiWeaponBreachDaComponent_1.UiWeaponBreachDaComponent
    ]),
    4: new UiModelCreateData_1.UiModelCreateData(1, 1, 4, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelLoadComponent_1.UiModelLoadComponent,
        UiModelLoadingIconComponent_1.UiModelLoadingIconComponent, UiModelEffectComponent_1
        .UiModelEffectComponent, UiModelRenderingMaterialComponent_1.UiModelRenderingMaterialComponent,
        UiModelAnsControllerComponent_1.UiModelAnsControllerComponent, UiModelRotateComponent_1
        .UiModelRotateComponent, UiWeaponDataComponent_1.UiWeaponDataComponent, UiWeaponBreachDaComponent_1
        .UiWeaponBreachDaComponent
    ]),
    5: new UiModelCreateData_1.UiModelCreateData(3, 1, 5, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelLoadComponent_1.UiModelLoadComponent,
        UiModelRotateComponent_1.UiModelRotateComponent, UiModelRenderingMaterialComponent_1
        .UiModelRenderingMaterialComponent, UiHuluSkinDataComponent_1.UiHuluSkinDataComponent
    ]),
    6: new UiModelCreateData_1.UiModelCreateData(3, 1, 6, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelLoadingIconComponent_1.UiModelLoadingIconComponent, UiModelActorComponent_1
        .UiModelActorComponent, UiModelLoadComponent_1.UiModelLoadComponent, UiModelRotateComponent_1
        .UiModelRotateComponent, UiModelRenderingMaterialComponent_1.UiModelRenderingMaterialComponent,
        UiHuluSkinDataComponent_1.UiHuluSkinDataComponent, UiModelEffectComponent_1.UiModelEffectComponent,
        UiModelAnsControllerComponent_1.UiModelAnsControllerComponent
    ]),
    7: new UiModelCreateData_1.UiModelCreateData(2, 1, 7, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent
    ]),
    8: new UiModelCreateData_1.UiModelCreateData(2, 1, 8, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelLoadComponent_1.UiModelLoadComponent,
        UiModelLoadingIconComponent_1.UiModelLoadingIconComponent, UiModelRenderingMaterialComponent_1
        .UiModelRenderingMaterialComponent, UiModelEffectComponent_1.UiModelEffectComponent,
        UiModelAnimationComponent_1.UiModelAnimationComponent, UiModelAnsControllerComponent_1
        .UiModelAnsControllerComponent
    ]),
    9: new UiModelCreateData_1.UiModelCreateData(0, 0, 9, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelEffectComponent_1.UiModelEffectComponent,
        UiModelRenderingMaterialComponent_1.UiModelRenderingMaterialComponent,
        UiModelAnsControllerComponent_1.UiModelAnsControllerComponent, UiRoleDataComponent_1
        .UiRoleDataComponent, UiRoleLoadComponent_1.UiRoleLoadComponent, UiModelLoadingIconComponent_1
        .UiModelLoadingIconComponent, UiRoleStateMachineComponent_1.UiRoleStateMachineComponent,
        UiModelTagComponent_1.UiModelTagComponent, UiRoleOrnamentComponent_1.UiRoleOrnamentComponent,
        UiRoleBuffComponent_1.UiRoleBuffComponent, UiRoleSpecialCaseComponent_1.UiRoleSpecialCaseComponent
    ]),
    10: new UiModelCreateData_1.UiModelCreateData(0, 0, 10, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelRenderingMaterialComponent_1
        .UiModelRenderingMaterialComponent, UiModelEffectComponent_1.UiModelEffectComponent,
        UiModelAnimationComponent_1.UiModelAnimationComponent, UiModelAnsControllerComponent_1
        .UiModelAnsControllerComponent, UiRoleLoadComponent_1.UiRoleLoadComponent, UiRoleDataComponent_1
        .UiRoleDataComponent, UiModelTagComponent_1.UiModelTagComponent, UiRoleOrnamentComponent_1
        .UiRoleOrnamentComponent, UiRoleBuffComponent_1.UiRoleBuffComponent, UiRoleSpecialCaseComponent_1
        .UiRoleSpecialCaseComponent
    ]),
    11: new UiModelCreateData_1.UiModelCreateData(1, 1, 11, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelLoadComponent_1.UiModelLoadComponent,
        UiModelAnimationComponent_1.UiModelAnimationComponent, UiModelRenderingMaterialComponent_1
        .UiModelRenderingMaterialComponent, UiModelEffectComponent_1.UiModelEffectComponent,
        UiModelAnsControllerComponent_1.UiModelAnsControllerComponent, UiModelRotateComponent_1
        .UiModelRotateComponent
    ]),
    12: new UiModelCreateData_1.UiModelCreateData(0, 0, 12, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelLoadComponent_1.UiModelLoadComponent,
        UiModelAnimationComponent_1.UiModelAnimationComponent, UiModelRenderingMaterialComponent_1
        .UiModelRenderingMaterialComponent, UiModelEffectComponent_1.UiModelEffectComponent,
        UiModelAnsControllerComponent_1.UiModelAnsControllerComponent, UiModelRotateComponent_1
        .UiModelRotateComponent, UiRoleWeaponComponent_1.UiRoleWeaponComponent, UiRoleDataComponent_1
        .UiRoleDataComponent, UiRoleStateMachineComponent_1.UiRoleStateMachineComponent,
        UiRoleLoadComponent_1.UiRoleLoadComponent, UiModelFadeComponent_1.UiModelFadeComponent,
        UiModelTagComponent_1.UiModelTagComponent, UiRoleOrnamentComponent_1.UiRoleOrnamentComponent,
        UiRoleBuffComponent_1.UiRoleBuffComponent, UiRoleSpecialCaseComponent_1.UiRoleSpecialCaseComponent
    ]),
    13: new UiModelCreateData_1.UiModelCreateData(2, 1, 8, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelLoadComponent_1.UiModelLoadComponent,
        UiModelLoadingIconComponent_1.UiModelLoadingIconComponent, UiModelRenderingMaterialComponent_1
        .UiModelRenderingMaterialComponent, UiModelEffectComponent_1.UiModelEffectComponent,
        UiModelAnimationComponent_1.UiModelAnimationComponent, UiModelAnsControllerComponent_1
        .UiModelAnsControllerComponent
    ]),
    25: new UiModelCreateData_1.UiModelCreateData(2, 1, 25, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelLoadComponent_1.UiModelLoadComponent,
        UiModelLoadingIconComponent_1.UiModelLoadingIconComponent, UiModelRenderingMaterialComponent_1
        .UiModelRenderingMaterialComponent, UiModelEffectComponent_1.UiModelEffectComponent,
        UiModelAnimationComponent_1.UiModelAnimationComponent, UiModelAnsControllerComponent_1
        .UiModelAnsControllerComponent
    ]),
    14: new UiModelCreateData_1.UiModelCreateData(4, 2, 14, [UiModelDataComponent_1.UiModelDataComponent,
        UiDangoDataComponent_1.UiDangoDataComponent, UiModelActorComponent_1.UiModelActorComponent,
        UiDangoLoadComponent_1.UiDangoLoadComponent, UiModelEffectComponent_1.UiModelEffectComponent,
        UiModelFadeComponent_1.UiModelFadeComponent, UiDangoStateMachineComponent_1
        .UiDangoStateMachineComponent, UiModelAnsControllerComponent_1.UiModelAnsControllerComponent
    ]),
    15: new UiModelCreateData_1.UiModelCreateData(4, 2, 15, [UiModelDataComponent_1.UiModelDataComponent,
        UiDangoDataComponent_1.UiDangoDataComponent, UiModelActorComponent_1.UiModelActorComponent,
        UiDangoLoadComponent_1.UiDangoLoadComponent, UiModelEffectComponent_1.UiModelEffectComponent,
        UiModelFadeComponent_1.UiModelFadeComponent, UiDangoStateMachineComponent_1
        .UiDangoStateMachineComponent, UiModelAnsControllerComponent_1.UiModelAnsControllerComponent,
        UiDangoOddsComponent_1.UiDangoOddsComponent, UiDangoCollisionComponent_1.UiDangoCollisionComponent,
        UiDangoMaterialChangeComponent_1.UiDangoMaterialChangeComponent
    ]),
    16: new UiModelCreateData_1.UiModelCreateData(4, 2, 16, [UiModelDataComponent_1.UiModelDataComponent,
        UiDangoDataComponent_1.UiDangoDataComponent, UiModelActorComponent_1.UiModelActorComponent,
        UiAbyssDangoLoadComponent_1.UiAbyssDangoLoadComponent, UiModelLoadingIconComponent_1
        .UiModelLoadingIconComponent, UiModelEffectComponent_1.UiModelEffectComponent,
        UiModelAnimationComponent_1.UiModelAnimationComponent, UiModelAnsControllerComponent_1
        .UiModelAnsControllerComponent
    ]),
    17: new UiModelCreateData_1.UiModelCreateData(5, 1, 17, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelLoadComponent_1.UiModelLoadComponent,
        UiModelLoadingIconComponent_1.UiModelLoadingIconComponent, UiModelEffectComponent_1
        .UiModelEffectComponent, UiModelRenderingMaterialComponent_1.UiModelRenderingMaterialComponent,
        UiModelAnimationComponent_1.UiModelAnimationComponent, UiModelAnsControllerComponent_1
        .UiModelAnsControllerComponent
    ]),
    18: new UiModelCreateData_1.UiModelCreateData(6, 1, 18, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelLoadComponent_1.UiModelLoadComponent,
        UiModelLoadingIconComponent_1.UiModelLoadingIconComponent, UiModelEffectComponent_1
        .UiModelEffectComponent, UiModelAnimationComponent_1.UiModelAnimationComponent,
        UiModelAnsControllerComponent_1.UiModelAnsControllerComponent, UiModelRenderingMaterialComponent_1
        .UiModelRenderingMaterialComponent, UiModelRotateComponent_1.UiModelRotateComponent,
        UiModelInputDataComponent_1.UiModelInputDataComponent, UiModelControlRotateComponent_1
        .UiModelControlRotateComponent, UiModelBuffComponent_1.UiModelBuffComponent, UiMotorDataComponent_1
        .UiMotorDataComponent, UiMotorLoadComponent_1.UiMotorLoadComponent, UiMotorStickerComponent_1
        .UiMotorStickerComponent, UiMotorDecorationComponent_1.UiMotorDecorationComponent,
        UiMotorSoarWingComponent_1.UiMotorSoarWingComponent
    ]),
    19: new UiModelCreateData_1.UiModelCreateData(7, 1, 19, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UIDecorationLoadComponent_1
        .UiDecorationLoadComponent, UiModelLoadingIconComponent_1.UiModelLoadingIconComponent,
        UiModelEffectComponent_1.UiModelEffectComponent, UiModelAnsControllerComponent_1
        .UiModelAnsControllerComponent, UiModelRenderingMaterialComponent_1
        .UiModelRenderingMaterialComponent
    ]),
    26: new UiModelCreateData_1.UiModelCreateData(9, 1, 26, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UIDecorationLoadComponent_1.UiDecorationLoadComponent
    ]),
    20: new UiModelCreateData_1.UiModelCreateData(6, 1, 20, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelLoadComponent_1.UiModelLoadComponent,
        UiModelLoadingIconComponent_1.UiModelLoadingIconComponent, UiModelEffectComponent_1
        .UiModelEffectComponent, UiModelAnimationComponent_1.UiModelAnimationComponent,
        UiModelAnsControllerComponent_1.UiModelAnsControllerComponent, UiModelRenderingMaterialComponent_1
        .UiModelRenderingMaterialComponent, UiModelRotateComponent_1.UiModelRotateComponent,
        UiModelBuffComponent_1.UiModelBuffComponent, UiMotorDataComponent_1.UiMotorDataComponent,
        UiMotorLoadComponent_1.UiMotorLoadComponent, UiMotorStickerComponent_1.UiMotorStickerComponent,
        UiMotorDecorationComponent_1.UiMotorDecorationComponent, UiMotorSoarWingComponent_1
        .UiMotorSoarWingComponent, UiMotorRoleComponent_1.UiMotorRoleComponent
    ]),
    21: new UiModelCreateData_1.UiModelCreateData(0, 0, 21, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelLoadingIconComponent_1
        .UiModelLoadingIconComponent, UiModelRenderingMaterialComponent_1.UiModelRenderingMaterialComponent,
        UiModelEffectComponent_1.UiModelEffectComponent, UiModelAnimationComponent_1
        .UiModelAnimationComponent, UiModelAnsControllerComponent_1.UiModelAnsControllerComponent,
        UiRoleLoadComponent_1.UiRoleLoadComponent, UiRoleDataComponent_1.UiRoleDataComponent,
        UiModelTagComponent_1.UiModelTagComponent, UiRoleOrnamentComponent_1.UiRoleOrnamentComponent,
        UiRoleBuffComponent_1.UiRoleBuffComponent, UiRoleSpecialCaseComponent_1.UiRoleSpecialCaseComponent
    ]),
    22: new UiModelCreateData_1.UiModelCreateData(0, 0, 22, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelLoadComponent_1.UiModelLoadComponent,
        UiModelAnimationComponent_1.UiModelAnimationComponent, UiModelRenderingMaterialComponent_1
        .UiModelRenderingMaterialComponent, UiModelEffectComponent_1.UiModelEffectComponent,
        UiModelAnsControllerComponent_1.UiModelAnsControllerComponent, UiModelRotateComponent_1
        .UiModelRotateComponent, UiRoleWeaponComponent_1.UiRoleWeaponComponent, UiRoleDataComponent_1
        .UiRoleDataComponent, UiRoleStateMachineComponent_1.UiRoleStateMachineComponent,
        UiRoleLoadComponent_1.UiRoleLoadComponent, UiModelFadeComponent_1.UiModelFadeComponent,
        UiRoleBuffPreviewComponent_1.UiRoleBuffPreviewComponent, UiModelTagComponent_1.UiModelTagComponent,
        UiRoleOrnamentComponent_1.UiRoleOrnamentComponent, UiRoleBuffComponent_1.UiRoleBuffComponent,
        UiRoleSpecialCaseComponent_1.UiRoleSpecialCaseComponent
    ]),
    23: new UiModelCreateData_1.UiModelCreateData(0, 0, 23, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiFormationRoleLoadComponent_1
        .UiFormationRoleLoadComponent, UiModelAnimationComponent_1.UiModelAnimationComponent,
        UiModelRenderingMaterialComponent_1.UiModelRenderingMaterialComponent, UiModelEffectComponent_1
        .UiModelEffectComponent, UiModelAnsControllerComponent_1.UiModelAnsControllerComponent,
        UiRoleDataComponent_1.UiRoleDataComponent, UiFormationRoleDataComponent_1
        .UiFormationRoleDataComponent, UiRoleWeaponComponent_1.UiRoleWeaponComponent, UiModelFadeComponent_1
        .UiModelFadeComponent, UiModelTagComponent_1.UiModelTagComponent, UiRoleOrnamentComponent_1
        .UiRoleOrnamentComponent, UiRoleBuffComponent_1.UiRoleBuffComponent, UiRoleSpecialCaseComponent_1
        .UiRoleSpecialCaseComponent
    ]),
    24: new UiModelCreateData_1.UiModelCreateData(8, 1, 24, [UiModelDataComponent_1.UiModelDataComponent,
        UiModelActorComponent_1.UiModelActorComponent, UiModelLoadComponent_1.UiModelLoadComponent,
        UiModelEffectComponent_1.UiModelEffectComponent, UiModelRenderingMaterialComponent_1
        .UiModelRenderingMaterialComponent, UiModelAnsControllerComponent_1.UiModelAnsControllerComponent,
        UIDecorationLoadComponent_1.UiDecorationLoadComponent
    ])
};
exports.getUiModelCreateDataPreDefine = getUiModelCreateDataPreDefine, exports.roleSpecialCaseMap = new Map([
    [1309, {
        Tags: ["角色.R2T1ThunderNanzhuMd10011.角色ui.雷漂泊者.男"]
    }],
    [1310, {
        Tags: ["角色.R2T1ThunderNanzhuMd10011.角色ui.雷漂泊者.女"]
    }]
]);
//# sourceMappingURL=UiModelDefine.js.map
