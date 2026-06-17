"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhotographValueSetup = void 0;
const UE = require("ue"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    PhotographController_1 = require("../PhotographController"),
    PhotographSetupBase_1 = require("./PhotographSetupBase");
class PhotographValueSetup extends PhotographSetupBase_1.PhotographSetupBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.pQi = (e, t = 0) => {
            var r;
            this.SetupConfig.IsReverseSet ? (r = this.SetupConfig.ValueRange, r = MathUtils_1.MathUtils
                    .RangeClamp(e, r[0], r[1], r[1], r[0]), PhotographController_1.PhotographController
                    .SetPhotographOption(this.SetupConfig.ValueType, r)) : PhotographController_1
                .PhotographController.SetPhotographOption(this.SetupConfig.ValueType, e)
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UISliderComponent],
            [2, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetSlider(1)
            .OnValueChangeCb.Bind(this.pQi), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .RootItem)
    }
    OnBeforeDestroy() {
        this.GetSlider(1)
            .OnValueChangeCb.Unbind(), this.SPe = void 0
    }
    OnBeforeShow() {
        this.SPe?.PlayLevelSequenceByName("Start01")
    }
    Refresh() {
        if (this.SetupConfig = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfig(this
                .SetupValueType), 0 !== this.SetupConfig.Type) {
            var t = this.SetupConfig.Name,
                r = this.GetText(0),
                r = (LguiUtil_1.LguiUtil.SetLocalTextNew(r, t), this.GetSlider(1)),
                t = this.SetupConfig.ValueRange;
            r.SetMinValue(t[0], !1, !1), r.SetMaxValue(t[1], !1, !1);
            let e = ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(this.SetupValueType);
            this.SetupConfig.IsReverseSet && (e = MathUtils_1.MathUtils.RangeClamp(e ?? t[2], t[0], t[1], t[1],
                t[0])), r.SetValue(e ?? t[2], !1)
        }
    }
}
exports.PhotographValueSetup = PhotographValueSetup;
//# sourceMappingURL=PhotographValueSetup.js.map
