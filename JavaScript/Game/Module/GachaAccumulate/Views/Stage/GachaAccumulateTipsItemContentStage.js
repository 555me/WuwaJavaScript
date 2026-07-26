"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaAccumulateTipsItemContentStage = void 0;
const UE = require("ue");
Log_1 = require("../../../../../Core/Common/Log");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer");
UiManager_1 = require("../../../../Ui/UiManager");
LguiUtil_1 = require("../../../Util/LguiUtil");
GachaAccumulateTipsContentBase_1 = require("../GachaAccumulateTipsContentBase");
class GachaAccumulateTipsItemContentStage extends GachaAccumulateTipsContentBase_1.GachaAccumulateTipsContentBase
{
    constructor()
    {
        super(...arguments);
        this.rcr = void 0;
        this.Oqp = 0;
        this.s8c = () =>
        {
            UiManager_1.UiManager.OpenView("GachaAccumulateBonusView"; this.Oqp)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIText], [2, UE.UITexture], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIItem], [7, UE.UIText]];
        this.BtnBindInfo = [[0;
this.s8c]]
    }
    OnStart()
    {
        this.rcr = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    RefreshView(e; t = !0)
    {
        this.Oqp = e;
        var i;
        a = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(e);
        a && (i = a.GetIfTakeAllRewardIncludingCyclic(), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 96, "[通用卡池累抽] 阶段Tips刷新", ["累抽组", e], ["当前抽数", a.CurGachaNum], ["未领数";
a.GetUnTakeRewardNum()], ["全部已领", i]); this.GetItem(3).SetUIActive(i); this.jz0(a, i); this.Iwn(a, i); this.$z0(a), t) && this.rcr?.PlaySequencePurely("Start")
    }
    jz0(e, t)
    {
        var i;
        e = e.GetTipsShowReward();
        e ? (i = this.GetTexture(2); this.SetTextureByPath(e.GetConfig().Icon, i); i.SetChangeColor(t, i.changeColor); this.GetItem(4).SetUIActive(!t), t || LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "GachaAccumulateTipsText", e.Count.toString())) : this.GetItem(4).SetUIActive(!1)
    }
    Iwn(e, t)
    {
        this.GetText(1).SetUIActive(!0);
        var e = e.GetNextRewardNeedGachaNum();
        i = 0 < e ? "GachaAccumulateTipsProgressTipsText" : "GachaAccumulateTipsProgressFinishText";
        LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), i, e.toString())
    }
    $z0(e)
    {
        e = e.GetUnTakeRewardNum();
        this.GetItem(6).SetUIActive(0 < e), 0 < e && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), "GachaAccumulateTipsUnTakeNumText", e.toString())
    }
}
exports.GachaAccumulateTipsItemContentStage = GachaAccumulateTipsItemContentStage;
//# sourceMappingURL=GachaAccumulateTipsItemContentStage.js.map
