"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ActivityMotorGiftSubView = void 0;
const UE = require("ue");
LguiUtil_1 = require("../../../../Util/LguiUtil");
ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase");
ActivitySubViewGeneralInfo_1 = require("../../../View/SubView/ActivitySubViewGeneralInfo");
class ActivityMotorGiftSubView extends ActivitySubViewBase_1.ActivitySubViewBase
{
    constructor()
    {
        super(...arguments);
        this.ActivityBaseData = void 0;
        this.t4f = void 0;
        this.z4v = () =>
        {
            this.ActivityBaseData.OpenMotorPreviewView()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIText], [3, UE.UIText], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIText], [7, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.z4v]]
    }
    async OnBeforeStartAsync()
    {
        this.t4f = new ActivitySubViewGeneralInfo_1.ActivitySubViewGeneralInfo;
        this.t4f.SetData(this.ActivityBaseData), await this.t4f.CreateThenShowByActorAsync(this.GetItem(1).GetOwner());
        this.t4f.SetRewardComponentVisible(!1);
        this.t4f.HideRemainTime()
    }
    OnStart()
    {
        this.OnRefreshView()
    }
    OnRefreshView()
    {
        this.J4v();
        this.U7C()
    }
    J4v()
    {
        var i = this.ActivityBaseData.GetMotorPreviewConfig();
        i && (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.Title), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), i.SubTitle))
    }
    U7C()
    {
        var i = this.ActivityBaseData.IsRewardObtained();
        this.GetItem(7).SetUIActive(i);
        this.GetItem(4).SetUIActive(!i), i ? this.Z4v() : (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), "MotorGiftHintDes"), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "MotorGiftHintName"); this.GetText(5)?.SetUIActive(!0))
    }
    Z4v()
    {
        var i = this.GetItem(7);
        i && (i = UE.LGUIBPLibrary.GetComponentInChildren(i.GetOwner(), UE.UIText.StaticClass(), !1), LguiUtil_1.LguiUtil.SetLocalTextNew(i, "MotorGiftFinishDes"))
    }
}
exports.ActivityMotorGiftSubView = ActivityMotorGiftSubView;
//# sourceMappingURL=ActivityMotorGiftSubView.js.map
