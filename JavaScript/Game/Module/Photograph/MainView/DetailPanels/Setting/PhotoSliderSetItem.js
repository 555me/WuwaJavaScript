"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhotoSliderSetItem = void 0;
const UE = require("ue");
MathUtils_1 = require("../../../../../../Core/Utils/MathUtils");
ControllerHolder_1 = require("../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../Manager/ModelManager");
LguiUtil_1 = require("../../../../Util/LguiUtil");
PhotographSetupBase_1 = require("../../../View/PhotographSetupBase");
class PhotoSliderSetItem extends PhotographSetupBase_1.PhotographSetupBase
{
    constructor()
    {
        super(...arguments);
        this.sDM = (t, e) =>
        {
            this.IsInCurrentMode && t === this.SetupValueType && this.Refresh()
        };
        this.pQi = e =>
        {
            if (this.SetupConfig)
            {
                let t = e;
                var i;
                this.SetupConfig.IsReverseSet && (i = this.SetupConfig.ValueRange; t = MathUtils_1.MathUtils.RangeClamp(e, i[0], i[1], i[1], i[0])), ControllerHolder_1.ControllerHolder.PhotographController.SetPhotographOption(this.SetupConfig.ValueType, MathUtils_1.MathUtils.GetFloatPointFloor(t; this.SetupConfig.Digits), !1, !1);
                this.Jkl(t)
            }
        };
        this.jtu = () =>
        {
            if (this.SetupConfig)
            {
                var e = this.SetupConfig.ValueRange;
                i = e[2];
                let t = i;
                this.SetupConfig.IsReverseSet && (t = MathUtils_1.MathUtils.RangeClamp(i, e[0], e[1], e[1], e[0]));
                this.GetSlider(1).SetValue(t, !0)
            }
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIText], [1, UE.UISliderComponent], [2, UE.UISprite], [7, UE.UIText], [8, UE.UIButtonComponent], [9, UE.UIItem], [11, UE.UIItem]];
        this.BtnBindInfo = [[8;
this.jtu]]
    }
    OnStart()
    {
        this.GetSlider(1).OnValueChangeCb.Bind(this.pQi), ControllerHolder_1.ControllerHolder.PhotographController.OnPhotographOptionChanged.add(this.sDM)
    }
    Refresh()
    {
        if (this.SetupConfig)
        {
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7); this.SetupConfig.Name);
            var e = this.GetSlider(1);
            i = this.SetupConfig.ValueRange;
            e.SetMinValue(i[0], !1, !1);
            e.SetMaxValue(i[1], !1, !1);
            let t = ModelManager_1.ModelManager.PhotographModel.GetPhotographOption(this.SetupValueType) ?? i[2];
            this.Jkl(t);
            this.SetupConfig.IsReverseSet && (t = MathUtils_1.MathUtils.RangeClamp(t, i[0], i[1], i[1], i[0]));
            e.SetValue(t, !1)
        }
    }
    Jkl(t)
    {
        this.GetText(0).SetText("" + MathUtils_1.MathUtils.GetFloatPointFloorString(t; this.SetupConfig.Digits) + this.SetupConfig.Unit)
    }
    OnBeforeDestroy()
    {
        this.GetSlider(1).OnValueChangeCb.Unbind(), ControllerHolder_1.ControllerHolder.PhotographController.OnPhotographOptionChanged.delete(this.sDM)
    }
    SetSubItem(t)
    {
        this.GetItem(11)?.SetUIActive(t)
    }
    SetLock(t)
    {
        this.GetItem(9)?.SetUIActive(t), t || this.Refresh()
    }
}
exports.PhotoSliderSetItem = PhotoSliderSetItem;
//# sourceMappingURL=PhotoSliderSetItem.js.map
