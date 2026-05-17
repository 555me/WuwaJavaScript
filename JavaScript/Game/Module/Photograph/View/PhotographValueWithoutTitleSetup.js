"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhotographValueWithoutTitleSetup = void 0;
const UE = require("ue"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    PhotographController_1 = require("../PhotographController"),
    PhotographSetupBase_1 = require("./PhotographSetupBase");
class PhotographValueWithoutTitleSetup extends PhotographSetupBase_1.PhotographSetupBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.pQi = (e, t = 0) => {
            var r;
            this.SetupConfig.IsReverseSet ? (r = this.SetupConfig.ValueRange, r = MathUtils_1.MathUtils.RangeClamp(e, r[0], r[1], r[1], r[0]), PhotographController_1.PhotographController.SetPhotographOption(this.SetupConfig.ValueType, r), this.GetText(2).SetText(MathUtils_1.MathUtils.GetFloatPointFloorString(r, 1))) : (PhotographController_1.PhotographController.SetPhotographOption(this.SetupConfig.ValueType, e), this.GetText(2).SetText(MathUtils_1.MathUtils.GetFloatPointFloorString(e, 1)))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [2, UE.UIText],
            [0, UE.UISliderComponent],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        this.GetSlider(0).OnValueChangeCb.Bind(this.pQi), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {
        this.GetSlider(0).OnValueChangeCb.Unbind(), this.SPe = void 0
    }
    OnBeforeShow() {
        this.SPe?.PlayLevelSequenceByName("Start01")
    }
    Refresh() {
        if (this.SetupConfig = ConfigManager_1.ConfigManager.PhotographConfig.GetPhotoSetupConfig(this.SetupValueType), 3 === this.SetupConfig.Type) {
            var t = this.GetSlider(0),
                r = this.SetupConfig.ValueRange;
            t.SetMinValue(r[0], !1, !1), t.SetMaxValue(r[1], !1, !1);
            let e = ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(this.SetupValueType);
            r = (e = this.SetupConfig.IsReverseSet ? MathUtils_1.MathUtils.RangeClamp(e ?? r[2], r[0], r[1], r[1], r[0]) : e) ?? r[2];
            t.SetValue(r, !1), this.GetText(2).SetText(MathUtils_1.MathUtils.GetFloatPointFloorString(r, 1))
        }
    }
}
exports.PhotographValueWithoutTitleSetup = PhotographValueWithoutTitleSetup;
//# sourceMappingURL=PhotographValueWithoutTitleSetup.js.map