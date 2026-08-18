"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaAccumulateTipsItemContent = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer");
UiManager_1 = require("../../../../Ui/UiManager");
LguiUtil_1 = require("../../../Util/LguiUtil");
GachaAccumulateTipsContentBase_1 = require("../GachaAccumulateTipsContentBase");
class GachaAccumulateTipsItemContent extends GachaAccumulateTipsContentBase_1.GachaAccumulateTipsContentBase
{
    constructor()
    {
        super(...arguments);
        this.rcr = void 0;
        this.Oqp = 0;
        this.Fqp = () =>
        {
            UiManager_1.UiManager.OpenView("GachaAccumulateBonusView"; this.Oqp)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UITexture], [2, UE.UIText], [3, UE.UIText], [4, UE.UIText], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIText]];
        this.BtnBindInfo = [[0;
this.Fqp]]
    }
    OnStart()
    {
        this.rcr = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    RefreshView(e; t = !0)
    {
        this.Oqp = e;
        var i = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(e);
        i && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 96, "[通用卡池累抽] 默认Tips刷新", ["累抽组", e], ["当前抽数", i.CurGachaNum], ["未领数";
i.GetUnTakeRewardNum()], ["全部已领";
i.GetIfTakeAllReward()]); this.It1(i); this.Nqp(i); this.Vqp(i); this.Hqp(i); this.Qbe(i); this.jqp(i); this.$qp(i), t) && this.bco()
    }
    bco()
    {
        this.rcr?.PlaySequencePurely("Start")
    }
    It1(e)
    {
        var t;
        i = e.GetTipsShowReward();
        i && (t = this.GetTexture(1); this.SetTextureByPath(i.GetConfig().Icon, t); t.SetChangeColor(e.GetIfTakeAllRewardIncludingCyclic(), t.changeColor))
    }
    Nqp(e)
    {
        var t;
        e = e.GetTipsShowReward();
        e && (t = this.GetText(2), LguiUtil_1.LguiUtil.SetLocalTextNew(t, "GachaAccumulateTipsText", e.Count.toString()))
    }
    Vqp(e)
    {
        var t = this.GetItem(6);
        e.GetIfTakeAllRewardIncludingCyclic() ? t.SetUIActive(!0) : t.SetUIActive(!1)
    }
    $qp(e)
    {
        this.GetItem(5).SetUIActive(!e.GetIfAllRewardAchieved())
    }
    Hqp(e)
    {
        var t;
        e = e.GetUnTakeRewardNum();
        this.GetItem(7).SetUIActive(0 < e), 0 < e && (t = this.GetText(8), LguiUtil_1.LguiUtil.SetLocalTextNew(t, "GachaAccumulateTipsUnTakeNumText", e.toString()))
    }
    Qbe(e)
    {
        var t = this.GetText(3);
        e = e.GetProgress();
        LguiUtil_1.LguiUtil.SetLocalTextNew(t, "GachaAccumulateTipsProgressText", e[0].toString(), e[1].toString())
    }
    jqp(e)
    {
        var e = e.GetNextRewardNeedGachaNum();
        t = this.GetText(4);
        0 < e ? LguiUtil_1.LguiUtil.SetLocalTextNew(t, "GachaAccumulateTipsProgressTipsText", e.toString()) : LguiUtil_1.LguiUtil.SetLocalTextNew(t, "GachaAccumulateTipsProgressFinishText", e.toString())
    }
}
exports.GachaAccumulateTipsItemContent = GachaAccumulateTipsItemContent;
//# sourceMappingURL=GachaAccumulateTipsItemContent.js.map
