"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.GachaAccumulateBonusViewContentStage = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../Core/Common/CustomPromise");
Log_1 = require("../../../../../Core/Common/Log");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
UiSequencePlayer_1 = require("../../../../Ui/Base/UiSequencePlayer");
PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem");
LguiUtil_1 = require("../../../Util/LguiUtil");
LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView");
GachaAccumulateBonusContentBase_1 = require("../GachaAccumulateBonusContentBase");
GachaAccumulateRewardItemStage_1 = require("./GachaAccumulateRewardItemStage");
GachaAccumulateStageBigRewardPanel_1 = require("./GachaAccumulateStageBigRewardPanel");
GachaAccumulateStageCyclicPanel_1 = require("./GachaAccumulateStageCyclicPanel");
class BigRewardSlot
{
    constructor()
    {
        this.Kind = 2;
        this.Reward = void 0
    }
    static MakeBig(t)
    {
        var e = new BigRewardSlot;
        return e.Kind = 0;
        e.Reward = t, e
    }
    static MakeCyclic()
    {
        var t = new BigRewardSlot;
        return t.Kind = 1, t
    }
    static MakeNone()
    {
        return new BigRewardSlot
    }
}
class GachaAccumulateBonusViewContentStage extends GachaAccumulateBonusContentBase_1.GachaAccumulateBonusContentBase
{
    constructor()
    {
        super(...arguments);
        this.rcr = void 0;
        this.Spt = void 0;
        this.lqe = void 0;
        this.Rz0 = void 0;
        this.Lz0 = void 0;
        this.xqp = () =>
        {};
        this.Dqp = 0;
        this.wz0 = GachaAccumulateBonusViewContentStage.bz0;
        this.Pz0 = 0;
        this.p2i = !1;
        this.Az0 = [];
        this.jdv = [];
        this.$dv = [];
        this.Wdv = !1;
        this.Kdv = !1;
        this.xpt = () =>
        {
            this.xqp()
        };
        this.Uz0 = t =>
        {
            var e;
            this.p2i && this.Spt && (this.p2i = !1; e = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(this.Dqp)) && (e = this.Dz0(e); this.Spt.ScrollToGridIndex(e))
        };
        this.xz0 = () =>
        {
            var t;
            !this.Spt || (t = this.Spt.GetDisplayGridEndIndex()) === this.wz0 || (this.wz0 = t) < 0 || (t = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(this.Dqp)) && this.Bz0(t)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIText], [2, UE.UILoopScrollViewComponent], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UISprite], [6, UE.UIHorizontalLayout], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIText], [11, UE.UIHorizontalLayout], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UISprite], [15, UE.UIHorizontalLayout], [16, UE.UIItem], [17, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem;
        this.Rz0 = new GachaAccumulateStageBigRewardPanel_1.GachaAccumulateStageBigRewardPanel;
        this.Lz0 = new GachaAccumulateStageCyclicPanel_1.GachaAccumulateStageCyclicPanel, await Promise.all([this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner());
this.Rz0.CreateThenShowByActorAsync(this.GetItem(8).GetOwner());
this.Lz0.CreateThenShowByActorAsync(this.GetItem(9).GetOwner())]);
        this.lqe.SetHelpBtnActive(!1);
        this.lqe.SetCloseCallBack(this.xpt)
    }
    OnStart()
    {
        this.rcr = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem);
        this.Spt = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(2); this.GetItem(3).GetOwner(), () => new GachaAccumulateRewardItemStage_1.GachaAccumulateRewardItemStage);
        this.Spt.BindOnScrollValueChanged(this.xz0);
        this.Spt.BindLateUpdate(this.Uz0)
    }
    OnBeforeDestroy()
    {
        this.Spt && (this.Spt.UnBindLateUpdate(); this.Spt.ClearGridProxies(); this.Spt = void 0)
    }
    async PlayStartSequence()
    {
        var t = new CustomPromise_1.CustomPromise;
        await this.rcr.PlaySequenceAsync("Start", t)
    }
    async PlayCloseSequence()
    {
        var t = new CustomPromise_1.CustomPromise;
        await this.rcr.PlaySequenceAsync("Close", t)
    }
    SetOnClickBackButtonCallBack(t)
    {
        this.xqp = t
    }
    kz0(t)
    {
        const e = ConfigManager_1.ConfigManager.GachaAccumulateConfig.GetHelpId(t);
        e <= 0 ? this.lqe?.SetHelpBtnActive(!1) : (this.lqe?.SetHelpBtnActive(!0); this.lqe?.SetHelpCallBack(() =>
        {
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
        }))
    }
    RefreshView(t)
    {
        this.Dqp = t;
        var e, i, a;
        s = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(t);
        s && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Gacha", 96, "[通用卡池累抽] 阶段奖励刷新", ["累抽组", t], ["当前抽数", s.CurGachaNum], ["奖励档位数", s.GroupData?.RewardInfos.length ?? 0]); this.kz0(t); a = 0 < (a = s.GetCyclicBaseGachaNum()) && s.CurGachaNum >= a; e = this.GetText(10); i = this.GetItem(17), a ? (LguiUtil_1.LguiUtil.SetLocalTextNew(e, "allProgressRewardsCompleted"); i.SetUIActive(!1)) : (e.SetText(s.CurGachaNum.toString()); i.SetUIActive(!0)); a = this.Qdv(s).length <= GachaAccumulateBonusViewContentStage.Xdv; this.Ydv(a), a ? (this.Rz0?.SetUiActive(!1); this.Lz0?.SetUiActive(!1); this.p2i = !1; this.Pz0 = t; this.zdv(t, s); this.Jdv(s)) : (this.v4e(t, s); this.K0i(s); this.Bz0(s)))
    }
    Ydv(t)
    {
        this.Spt?.SetTargetRootComponentActive(!t);
        this.GetItem(4).SetUIActive(!t);
        this.GetItem(8).SetUIActive(!t);
        this.GetItem(9).SetUIActive(!t);
        this.GetHorizontalLayout(11).RootUIComp.SetUIActive(t);
        this.GetItem(13).SetUIActive(t)
    }
    v4e(t, e)
    {
        var i;
        a = [];
        let s = void 0;
        for (const r of e.GroupData.RewardInfos) r.GetIfCyclic() || ((i = new GachaAccumulateRewardItemStage_1.GachaAccumulateRewardItemStageData).AccumulateId = t; i.Data = r; i.LastData = s, a.push(i); s = r);
        this.wz0 = GachaAccumulateBonusViewContentStage.bz0;
        this.Pz0 !== t && (this.Pz0 = t; this.p2i = !0);
        this.Spt.RefreshByData(a)
    }
    zdv(t, e)
    {
        this.Wdv ? this.Kdv && this.Zdv(t, e) : (this.Wdv = !0; e = this.Qdv(e).length; this.emv(e); this.tmv(t, e))
    }
    async tmv(t, e)
    {
        var i = this.GetItem(12);
        a = this.GetHorizontalLayout(11);
        if (i && a)
        {
            i.SetUIActive(!1);
            var s = [];
            for (let t = 0; t < e; t++)
            {
                var r = LguiUtil_1.LguiUtil.CopyItem(i, a.RootUIComp);
                h = (r.SetUIActive(!0), new GachaAccumulateRewardItemStage_1.GachaAccumulateRewardItemStage);
                this.jdv.push(h), s.push(h.CreateThenShowByActorAsync(r.GetOwner()))
            }
            await Promise.all(s);
            this.Kdv = !0;
            var o = ModelManager_1.ModelManager.GachaAccumulateModel.GetAccumulateData(t);
            o && (this.Zdv(t, o); this.Jdv(o))
        }
    }
    Zdv(t, e)
    {
        let i = void 0;
        a = 0;
        for (const h of e.GroupData.RewardInfos)
        {
            var s, r;
            h.GetIfCyclic() || ((s = this.jdv[a]) && ((r = new GachaAccumulateRewardItemStage_1.GachaAccumulateRewardItemStageData).AccumulateId = t; r.Data = h; r.LastData = i, s.Refresh(r, !1, a)); i = h, a++)
        }
    }
    emv(e)
    {
        var i = this.GetItem(16);
        a = this.GetHorizontalLayout(15);
        if (i && a)
        {
            i.SetUIActive(!1);
            for (let t = 0; t < e; t++)
            {
                var s = LguiUtil_1.LguiUtil.CopyItem(i, a.RootUIComp);
                s.SetUIActive(!0);
                this.$dv.push(s)
            }
        }
    }
    K0i(t)
    {
        this.Gz0(t);
        var e = this.Qdv(t);
        this.GetSprite(5).fillAmount = this.imv(e, t.CurGachaNum);
        this.c2v(this.Az0, e, t.CurGachaNum)
    }
    Jdv(t)
    {
        var e = this.Qdv(t);
        i = this.GetSprite(14);
        a = this.GetHorizontalLayout(15).RootUIComp.Width;
        i.fillAmount = this.rmv(e, t.CurGachaNum, a);
        this.c2v(this.$dv, e, t.CurGachaNum)
    }
    c2v(e, i, a)
    {
        for (let t = 0; t < e.length; t++)
        {
            var s;
            r = e[t].GetAttachUIChild(1);
            r && (s = t < i.length && a >= i[t]; r.SetUIActive(s))
        }
    }
    Qdv(t)
    {
        var e = [];
        for (const i of t.GroupData.RewardInfos) i.GetIfCyclic() || e.push(i.GachaNum);
        return e
    }
    imv(e, i)
    {
        if (0 === e.length) return 0;
        var a = GachaAccumulateBonusViewContentStage.qz0;
        s = GachaAccumulateBonusViewContentStage.Oz0;
        t = a + s * (e.length - 1);
        let r = 0;
        if (e[e.length - 1] <= i) r = t;
        else if (i < e[0]) r = a * (i / e[0]);
        else
        {
            let t = 0;
            for (; t < e.length - 1 && !(i >= e[t] && i < e[t + 1]); t++);
            var h = (i - e[t]) / (e[t + 1] - e[t]);
            r = a + s * t + s * h
        }
        a = 0 < t ? r / t : 0;
        return a < 0 ? 0 : 1 < a ? 1 : a
    }
    rmv(e, i, a)
    {
        if (0 === e.length) return 0;
        var s = GachaAccumulateBonusViewContentStage.qz0;
        t = s + a;
        if (1 === e.length) return (r = e[0]) <= 0 || (r = i / r) < 0 ? 0 : 1 < r ? 1 : r;
        var r = a / (e.length - 1);
        let h = 0;
        if (e[e.length - 1] <= i) h = t;
        else if (i < e[0]) h = s * (i / e[0]);
        else
        {
            let t = 0;
            for (; t < e.length - 1 && !(i >= e[t] && i < e[t + 1]); t++);
            a = (i - e[t]) / (e[t + 1] - e[t]);
            h = s + r * t + r * a
        }
        s = 0 < t ? h / t : 0;
        return s < 0 ? 0 : 1 < s ? 1 : s
    }
    Gz0(t)
    {
        var e = this.GetItem(7);
        i = this.GetHorizontalLayout(6);
        if (e && i)
        {
            e.SetUIActive(!1);
            var a = t.GroupData.RewardInfos.filter(t => !t.GetIfCyclic()).length;
            if (this.Az0.length !== a)
            {
                for (const r of this.Az0) r.GetOwner()?.K2_DestroyActor();
                for (let t = this.Az0.length = 0; t < a; t++)
                {
                    var s = LguiUtil_1.LguiUtil.CopyItem(e, i.RootUIComp);
                    s.SetUIActive(!0);
                    this.Az0.push(s)
                }
            }
        }
    }
    Dz0(t)
    {
        let e = -1;
        i = 0;
        for (const a of t.GroupData.RewardInfos) a.GetIfCyclic() || (2 === a.Status && (e = i), i++);
        return e < 0 ? 0 : e
    }
    Bz0(t)
    {
        var e = this.Fz0(t);
        0 === e.Kind ? (this.Rz0?.SetUiActive(!0); this.Rz0?.Refresh(this.Dqp, e.Reward); this.Lz0?.SetUiActive(!1)) : (this.Rz0?.SetUiActive(!1); 1 === e.Kind ? (e = t.GroupData.RewardInfos.find(t => t.GetIfCyclic()); this.Lz0?.SetUiActive(!0); this.Lz0?.Refresh(this.Dqp, e, t)) : this.Lz0?.SetUiActive(!1))
    }
    Fz0(t)
    {
        var e = t.GroupData.RewardInfos;
        i = e.filter(t => !t.GetIfCyclic() && t.IsBigReward);
        e = e.find(t => t.GetIfCyclic());
        t = t.CurGachaNum >= t.GetCyclicBaseGachaNum();
        e = void 0 !== e && (e.IsPreView || t);
        t = this.Spt?.GetDisplayGridEndIndex() ?? -1;
        const a = 0 <= t ? this.Spt?.TryGetCachedData(t) : void 0;
        return a?.Data ? (t = i.find(t => t.GachaNum > a.Data.GachaNum)) ? BigRewardSlot.MakeBig(t) : e ? BigRewardSlot.MakeCyclic() : BigRewardSlot.MakeNone() : this.Nz0(i, e)
    }
    Nz0(t, e)
    {
        return 0 < t.length ? (t = t.find(t => 0 === t.Status) ?? t[0], BigRewardSlot.MakeBig(t)) : e ? BigRewardSlot.MakeCyclic() : BigRewardSlot.MakeNone()
    }
}(exports.GachaAccumulateBonusViewContentStage = GachaAccumulateBonusViewContentStage).qz0 = 90;
GachaAccumulateBonusViewContentStage.Oz0 = 180;
GachaAccumulateBonusViewContentStage.bz0 = -2;
GachaAccumulateBonusViewContentStage.Xdv = 9;
//# sourceMappingURL=GachaAccumulateBonusViewContentStage.js.map
