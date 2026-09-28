"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBackpackFight = void 0;
const UE = require("ue");
CustomPromise_1 = require("../../../../../../../Core/Common/CustomPromise");
TickSystem_1 = require("../../../../../../../Core/Tick/TickSystem");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiPanelBase_1 = require("../../../../../../Ui/Base/UiPanelBase");
UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer");
InputMappingsDefine_1 = require("../../../../../../Ui/InputDistribute/InputMappingsDefine");
LguiEventSystemManager_1 = require("../../../../../../Ui/LguiEventSystem/LguiEventSystemManager");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlViewManager_1 = require("../../DangoBrawlViewManager");
class DangoBrawlBackpackFight extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Wim = void 0;
        this.ac = DangoBrawlDefine_1.EDangoBrawlFightState.Default;
        this.WinCount = -1;
        this.hFg = -1;
        this.eBS = TickSystem_1.TickSystem.InvalidId;
        this.tBS = 0;
        this.iBS = !1;
        this.fTM = -1n;
        this.PLM = !1;
        this.rBS = void 0;
        this.oBS = void 0;
        this.nBS = 1e4;
        this.GrM = !0;
        this.OrM = !1;
        this.$pt = void 0;
        this.$jm = i =>
        {};
        this.vK1 = i =>
        {
            i === DangoBrawlDefine_1.DangoBrawlSeqKey.BaqckpackMatching && this.hBS()
        };
        this.gLM = (i, t) =>
        {
            i && UE.KismetSystemLibrary.GetFrameCount() !== this.fTM && this._BS()
        };
        this.uBS = (i, t, e) =>
        {
            1 === t.TouchType && UE.KismetSystemLibrary.GetFrameCount() !== this.fTM && this._BS()
        };
        this.hfv = () =>
        {
            var i;
            this.ac === DangoBrawlDefine_1.EDangoBrawlFightState.Matching ? this.cBS() : DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfHolding() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfLayerMode() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfThreeChoose() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfOverWeight() || DangoBrawlViewManager_1.DangoBrawlViewManager.TryBlockIfLayerMode() || (i = ModelManager_1.ModelManager.DangoBrawlModel.GetBattleManager(); this.dBS(i))
        };
        this.qQv = () =>
        {
            this.Ihy()
        };
        this.mBS = () =>
        {
            this.Og()
        }
    }
    get gBS()
    {
        return this.GetButton(0)
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UISprite], [4, UE.UIItem], [5, UE.UIText], [6, UE.UIText], [7, UE.UISprite], [8, UE.UIItem], [9, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.hfv]]
    }
    OnStart()
    {
        var i = this.OpenParam;
        void 0 !== i && (this.Wim = i; this.nBS = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetActivityConfigById(i.Id)?.StartFightDuringTime ?? this.nBS; this.Lio(); this.Owt(DangoBrawlDefine_1.EDangoBrawlFightState.Default); this.Og(); this.Ihy(); this.yWe())
    }
    OnBeforeDestroy()
    {
        this.fBS();
        this.CBS();
        this.jyr();
        this.Nmt()
    }
    ClickFight()
    {
        this.hfv()
    }
    IsFightBtnInteractive()
    {
        return this.GrM && !this.OrM
    }
    yWe()
    {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.qQv), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnDangoBrawlLoseCountChanged; this.mBS)
    }
    Nmt()
    {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlCostChanged; this.qQv), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnDangoBrawlLoseCountChanged; this.mBS)
    }
    Lio()
    {
        this.jyr();
        var i = this.GetRootItem();
        void 0 !== i && (this.$pt = new UiSequencePlayer_1.UiSequencePlayer(i); this.$pt.BindOnStartSequenceEvent(this.$jm); this.$pt.BindOnEndSequenceEvent(this.vK1))
    }
    jyr()
    {
        this.$pt?.Clear();
        this.$pt = void 0
    }
    pBS()
    {
        this.PLM || (this.PLM = !0; this.fTM = UE.KismetSystemLibrary.GetFrameCount(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnInputAnyKey; this.gLM), ControllerHolder_1.ControllerHolder.InputDistributeController.BindTouch(InputMappingsDefine_1.touchIdMappings.Touch1; this.uBS))
    }
    fBS()
    {
        this.PLM && (this.PLM = !1; this.fTM = -1n, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnInputAnyKey; this.gLM), ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindTouch(InputMappingsDefine_1.touchIdMappings.Touch1; this.uBS))
    }
    _BS()
    {
        var i;
        this.ac !== DangoBrawlDefine_1.EDangoBrawlFightState.Matching || (i = LguiEventSystemManager_1.LguiEventSystemManager.GetNowHitComponent(); this.vBS(i)) || this.cBS()
    }
    cBS()
    {
        this.ac === DangoBrawlDefine_1.EDangoBrawlFightState.Matching && (this.iBS = !0; this.CBS(); this.tBS = 0; this.Owt(DangoBrawlDefine_1.EDangoBrawlFightState.Default); this.hBS(); this.rBS?.SetResult(void 0))
    }
    hBS()
    {
        var i = this.oBS;
        this.oBS = void 0, i?.SetResult(void 0)
    }
    vBS(i)
    {
        if (void 0 !== i)
        {
            var e = this.gBS?.GetRootComponent();
            if (void 0 !== e)
            {
                let t = i;
                for (let i = 0; void 0 !== t && i < 32; i++)
                {
                    if (t === e) return !0;
                    t = t.GetParentAsUIItem() ?? void 0
                }
            }
        }
        return !1
    }
    Owt(i)
    {
        var t = this.ac;
        this.ac = i, t !== DangoBrawlDefine_1.EDangoBrawlFightState.Matching && i === DangoBrawlDefine_1.EDangoBrawlFightState.Matching ? (this.pBS(); this.oBS = new CustomPromise_1.CustomPromise; this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BaqckpackMatching)) : t === DangoBrawlDefine_1.EDangoBrawlFightState.Matching && i !== DangoBrawlDefine_1.EDangoBrawlFightState.Matching && (this.fBS(); i === DangoBrawlDefine_1.EDangoBrawlFightState.Default) && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BaqckpackReturn);
        this.lfv(), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlFightStateModify, i, t)
    }
    lfv()
    {
        switch (this.GetItem(1).SetUIActive(!1); this.GetItem(2).SetUIActive(!1); this.ac)
        {
            case DangoBrawlDefine_1.EDangoBrawlFightState.Default:
                this._fv();
                break;
            case DangoBrawlDefine_1.EDangoBrawlFightState.Matching:
                this.ufv()
        }
    }
    _fv()
    {
        this.GetItem(1).SetUIActive(!0)
    }
    ufv()
    {
        this.GetItem(2).SetUIActive(!0);
        this.cfv(0)
    }
    Og()
    {
        var i, t, e, s, a;
        n = this.Wim.InstBase;
        void 0 !== n && void 0 !== (s = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetChallengeConfigById(n.e8n)) && (i = n.sz0; n = n.nz0; t = s.WinCount; e = s.AdditionRound; s = s.HpCount; a = t <= i && 0 < e; this.GetItem(8)?.SetUIActive(!a); this.GetItem(9)?.SetUIActive(a); this.GetText(5)?.SetText(a ? i - t + "/" + e : i + "/" + t); this.GetText(6)?.SetText(s - n + "/" + s), 0 <= this.hFg && this.hFg > n && this.$pt?.PlaySequencePurely(DangoBrawlDefine_1.DangoBrawlSeqKey.BackpackHeartUp); this.WinCount = i; this.hFg = n)
    }
    cfv(i)
    {
        i = .166 + (.834 - .166) * i;
        this.GetSprite(3).SetFillAmount(i);
        i = 360 * (1 - i);
        this.GetItem(4)?.SetUIRelativeRotation(new UE.Rotator(0, i, 0))
    }
    SetFightBtnInteractive(i)
    {
        this.GrM = i;
        this.yBS()
    }
    yBS()
    {
        var i = this.GrM && !this.OrM;
        this.GetSprite(7)?.SetUIActive(!i)
    }
    async SBS()
    {
        this.CBS();
        this.tBS = 0;
        this.iBS = !1;
        this.cfv(0);
        const t = new CustomPromise_1.CustomPromise;
        this.rBS = t;
        this.eBS = TickSystem_1.TickSystem.Add(i =>
        {
            this.MBS(i, t)
        }, "DangoBrawlMatchingProgress", 0, !0, 0, !0)?.Id ?? TickSystem_1.TickSystem.InvalidId, await t.Promise;
        this.rBS = void 0
    }
    CBS()
    {
        this.eBS !== TickSystem_1.TickSystem.InvalidId && (TickSystem_1.TickSystem.Remove(this.eBS); this.eBS = TickSystem_1.TickSystem.InvalidId)
    }
    Ihy()
    {
        this.gBS?.SetSelfInteractive(!0);
        var i = ModelManager_1.ModelManager.DangoBrawlModel.GetDataController()?.GetViewCost() ?? 0;
        i = (this.Wim.FightersServerData.GetSelfFighter()?.Cost ?? 0) < i;
        this.gBS?.SetEnable(!i);
        this.OrM = i;
        this.yBS()
    }
    MBS(i, t)
    {
        this.tBS += i;
        let e = this.tBS / this.nBS;
        1 <= e ? (e = 1; this.cfv(e); this.CBS(); t.SetResult(void 0)) : this.cfv(e)
    }
    async dBS(i)
    {
        var t;
        this.iBS = !1;
        this.Owt(DangoBrawlDefine_1.EDangoBrawlFightState.Matching), void 0 !== this.oBS && await this.oBS.Promise;
        this.iBS || (await Promise.all([this.SBS(), i.LoadEntityResource()]); this.iBS) || (this.Owt(DangoBrawlDefine_1.EDangoBrawlFightState.Enter); t = i.NeedTrashTalk ? DangoBrawlDefine_1.EDangoBrawlFsmState.TrashTalkState : DangoBrawlDefine_1.EDangoBrawlFsmState.FightingState; i.GetBattleFsm()?.ChangeState(t); i.NeedTrashTalk = !1)
    }
}
exports.DangoBrawlBackpackFight = DangoBrawlBackpackFight;
//# sourceMappingURL=DangoBrawlBackpackFight.js.map
