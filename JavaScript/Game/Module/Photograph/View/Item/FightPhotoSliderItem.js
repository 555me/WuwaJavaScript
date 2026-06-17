"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FightPhotoSliderItem = void 0;
const UE = require("ue"),
    MathUtils_1 = require("../../../../../Core/Utils/MathUtils"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    FightPhotoSetupBase_1 = require("./FightPhotoSetupBase");
class FightPhotoSliderItem extends FightPhotoSetupBase_1.FightPhotoSetupBase {
    constructor() {
        super(...arguments), this.pQi = t => {
            var i = this.SetupConfig.ValueRange,
                i = this.SetupConfig.IsReverseSet ? MathUtils_1.MathUtils.RangeClamp(t, i[0], i[1], i[1], i[
                    0]) : t,
                i = MathUtils_1.MathUtils.GetFloatPointFloor(i, this.SetupConfig.Digits);
            this.Jkl(t), this.OnSetupValueChange(i)
        }, this.FcC = () => {
            var t, i;
            this.SetupConfig && (t = (i = this.SetupConfig.ValueRange)[2], i = this.SetupConfig
                .IsReverseSet ? MathUtils_1.MathUtils.RangeClamp(t, i[0], i[1], i[1], i[0]) : t, this
                .GetSlider(0)
                .SetValue(i, !0))
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISliderComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UIText],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.FcC]
        ]
    }
    OnStart() {
        this.GetSlider(0)
            .OnValueChangeCb.Bind(this.pQi)
    }
    Refresh() {
        var t, i, s;
        this.SetupConfig && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), this.SetupConfig.Name), s =
            this.SetupConfig.ValueRange, (t = this.GetSlider(0))
            .SetMinValue(s[0], !1, !1), t.SetMaxValue(s[1], !1, !1), i = ModelManager_1.ModelManager
            .FightPhotoModel.GetFightPhotoSetupOption(this.SetupConfig.Id) ?? s[2], s = this.SetupConfig
            .IsReverseSet ? MathUtils_1.MathUtils.RangeClamp(i, s[0], s[1], s[1], s[0]) : i, t.SetValue(s, !
                1), this.Jkl(s))
    }
    Jkl(t) {
        this.GetText(2)
            .SetText("" + MathUtils_1.MathUtils.GetFloatPointFloorString(t, this.SetupConfig.Digits) + this
                .SetupConfig.Unit)
    }
    OnBeforeDestroy() {
        this.GetSlider(0)
            .OnValueChangeCb.Unbind()
    }
}
exports.FightPhotoSliderItem = FightPhotoSliderItem;
//# sourceMappingURL=FightPhotoSliderItem.js.map
