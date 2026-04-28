"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DropCatchGameplayView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../../../../Core/Audio/AudioSystem"),
    Info_1 = require("../../../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../../Common/TimeUtil"),
    ModelManager_1 = require("../../../../../../Manager/ModelManager"),
    UiSequencePlayer_1 = require("../../../../../../Ui/Base/UiSequencePlayer"),
    UiTickViewBase_1 = require("../../../../../../Ui/Base/UiTickViewBase"),
    UiManager_1 = require("../../../../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../../../../Util/LguiUtil"),
    DropCatchGameplayCountDownView_1 = require("./DropCatchGameplayCountDownView"),
    DropCatchGameplayDropItemFxView_1 = require("./DropCatchGameplayDropItemFxView"),
    DropCatchGameplayFloatEffView_1 = require("./DropCatchGameplayFloatEffView"),
    DropCatchGameplayJoystickView_1 = require("./DropCatchGameplayJoystickView"),
    DropCatchGameplayMsgView_1 = require("./DropCatchGameplayMsgView"),
    DropCatchGameplayRoleView_1 = require("./DropCatchGameplayRoleView"),
    ROBOT_POS_X = 140;
class DropCatchGameplayView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.MSr = void 0, this.fQg = void 0, this.O_C = void 0, this.G_C = void 0, this.CQg = void 0, this.tQg = void 0, this.pQg = [], this.F_C = [], this.N_C = void 0, this.eyC = void 0, this.xYg = void 0, this.V_C = void 0, this.yyC = 1, this.SyC = 0, this.MyC = void 0, this.EyC = [
            ["idle_L", "idle_R"],
            ["happy_L", "happy_R"]
        ], this.bJC = void 0, this.SQg = () => {
            this.PlaySequence("Use"), AudioSystem_1.AudioSystem.PostEvent("play_ui_goldcatch_efx_energy_use"), this.MSr.UseRoleSkill()
        }, this.MQg = () => {
            this.MSr.GetGameplayLogic()?.GetGameplayInputMgr().ReleaseMoveInputAction(), UiManager_1.UiManager.OpenView("DropCatchGameplayPauseView", this.MSr)
        }, this.Nvc = () => {
            this.MSr.GetGameplayLogic()?.GetGameplayInputMgr().ReleaseMoveInputAction(), UiManager_1.UiManager.OpenView("DropCatchDropItemDetailView", this.MSr)
        }
    }
    OnRegisterComponent() {
        this.MSr = this.OpenParam, this.MSr.RegisterView(this), this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIButtonComponent],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIArtText],
            [7, UE.UIVerticalLayout],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UISprite],
            [11, UE.UISprite],
            [12, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIText],
            [17, UE.UIItem],
            [18, UE.UIArtText],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UIItem],
            [23, UE.SpineSkeletonAnimationComponent],
            [24, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.SQg],
            [4, this.MQg],
            [5, this.Nvc]
        ]
    }
    async OnBeforeStartAsync() {
        await Promise.all([this.EQg(), this._Qg(), this.IQg()]), await this.ResetView(!1)
    }
    OnStart() {
        this.H_C(), this.TQg()
    }
    async wJC() {
        var t = this.MSr.GetGameplayConfig()?.BgRoleId ?? 0;
        t <= 0 ? this.bJC ? this.bJC.Hide() : this.GetItem(24)?.SetUIActive(!1) : (t = {
            RoleId: t
        }, this.bJC ? (this.bJC.OpenParam = t, this.bJC.Show()) : (this.bJC = new DropCatchGameplayRoleView_1.DropCatchGameplayRoleView, await this.bJC.CreateThenShowByActorAsync(this.GetItem(24).GetOwner(), t)), this.bJC.PlayAnimation("idle_L"))
    }
    TQg() {
        this.N_C || (this.N_C = new DropCatchGameplayPanelViewPool, this.N_C.Init(async () => {
            var t = new DropCatchGameplayFloatEffView_1.DropCatchGameplayFloatEffView;
            return await t.CreateByResourceIdAsync("UiItem_GoldCatchPnlRoleBuff", this.GetItem(22)), t
        })), this.eyC || (this.eyC = new DropCatchGameplayPanelViewPool, this.eyC.Init(async () => {
            var t = new DropCatchGameplayDropItemFxView_1.DropCatchGameplayDropItemFxView;
            return await t.CreateByResourceIdAsync("UiItem_DropItemFx", this.GetItem(22)), t
        }))
    }
    RQg() {
        this.N_C?.DestroyAll(), this.eyC?.DestroyAll()
    }
    OnBeforeDestroy() {
        this.RQg(), AudioSystem_1.AudioSystem.SetState("game_sys_fever", "none"), this.MSr.OnGameplayViewDestroyed()
    }
    bQg() {
        this.N_C?.RecycleAll(), this.eyC?.RecycleAll()
    }
    async ResetView(t) {
        this.LQg(), this.UpdateScore(), this.UpdateRemainTime(), this.UpdateRoleSkillState(), this.UpdateRoleEnergy(), this.HideMsgView(), this.bQg(), this.RefreshCrazyMode(!1), this.GetText(16)?.SetUIActive(this.MSr.GetEnableDebug()), this.xYg?.Destroy(), this.xYg = void 0, this.odC(), this.ndC(), this.gFm(), this.GetItem(21)?.SetUIActive(!1), t && this.UiViewSequence?.StopPrevSequence(!1), this.fQg?.Reset(), await Promise.all([this.t5t(), this.wJC()])
    }
    async CreateFloatEffView(t, i) {
        var e, s = this.MSr.GetGameplayLogic()?.GetGameplayRoleMgr().GetRole()?.GetFloatEffPos();
        s ? (e = await this.N_C?.GetAsync()) ? (s = {
            Pos: s,
            Icon: t,
            Score: i,
            IsOrangeScore: "InSkill" === this.MSr.GetGameplayLogic()?.GetGameplayRoleMgr().GetRole()?.GetSkillState()
        }, e.OpenParam = s, e.Show()) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "FloatEffPool Get is null") : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "floatEffPos is null")
    }
    async CreateDropItemFxView(t, i) {
        var e = await this.eyC?.GetAsync();
        e ? (e.OpenParam = {
            Type: t,
            Pos: i
        }, e.Show()) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "DropItemFxPool Get is null")
    }
    async EQg() {
        this.fQg = new DropCatchGameplayJoystickView_1.DropCatchGameplayJoystickView, await this.fQg.CreateThenShowByActorAsync(this.GetItem(12).GetOwner(), this.MSr)
    }
    async IQg() {
        this.O_C = new DropCatchGameplayMsgView_1.DropCatchGameplayLeftMsgView, this.O_C.ActiveCallback = t => {
            this.IyC(t ? 1 : 0)
        }, this.G_C = new DropCatchGameplayMsgView_1.DropCatchGameplayLeftMsgView, await Promise.all([this.O_C.CreateByActorAsync(this.GetItem(14).GetOwner()), this.G_C.CreateByActorAsync(this.GetItem(19).GetOwner())])
    }
    ShowMsgView(t) {
        switch (t.Type) {
            case "Gameplay":
                this.O_C.OpenParam = t, this.O_C?.Show();
                break;
            case "DropItem":
                this.G_C.OpenParam = t, this.G_C?.Show()
        }
    }
    HideMsgView() {
        this.O_C?.Hide(), this.G_C?.Hide()
    }
    async _Qg() {
        this.CQg || (this.CQg = new DropCatchGameplayRoleView_1.DropCatchGameplayRoleView, this.CQg.PosChangeCallback = t => {
            this.TyC(t <= ROBOT_POS_X ? 1 : 0)
        }, await this.CQg.CreateByResourceIdAsync("UiItem_GoldCatchPnlRole", this.GetRoleUiParent()), await this.CQg.CreateFxView())
    }
    async t5t() {
        var t, i;
        this.CQg ? (this.CQg.Hide(), (t = this.MSr?.GetGameplayLogic()?.GetRole()) ? (i = {
            RoleId: t.GetRoleId()
        }, this.CQg.OpenParam = i, this.CQg.UpdateRolePos(t.GetRolePos()), await this.CQg.RefreshSpine(), this.CQg.PlayAnimation(t.GetAnimState()), this.CQg.Show()) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "GetRole is null")) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "RoleView is null")
    }
    LQg() {
        var t = this.MSr.GetGameplayViewModel()?.GetScoreLevels();
        if (t) {
            this.tQg || (this.tQg = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(7), () => {
                return new DropCatchGameplayScoreItem
            })), this.pQg.length = 0;
            for (const i of t) this.pQg.push({
                Score: i,
                IsFinish: !1
            })
        } else Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "获取关卡配置失败", ["Id", this.MSr.GetCurGameplayId()])
    }
    H_C() {
        this.V_C = this.GetItem(1)?.GetAttachUIChild(0), this.V_C && this.V_C?.SetUIActive(!1)
    }
    GetDropItemLayer(i) {
        if (this.V_C) {
            var e = this.F_C.length;
            if (e <= i) {
                for (let t = e; t <= i; t++) {
                    var s = LguiUtil_1.LguiUtil.CopyItem(this.V_C, this.GetItem(1));
                    s.SetUIActive(!0), this.F_C.push(s)
                }
                for (let t = 0; t < this.F_C.length; t++) this.F_C[t].SetHierarchyIndex(this.F_C.length - t)
            }
            return this.F_C[i]
        }
        Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "DropItemLayerTemplate is null")
    }
    GetRoleUiParent() {
        return this.GetItem(2)
    }
    UpdateRoleEnergy() {
        var t, i = this.MSr.GetGameplayLogic()?.GetRole();
        i ? (t = i.GetEnergy(), i = i.GetMaxEnergy(), this.GetSprite(10)?.SetFillAmount(t / i)) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "获取角色失败")
    }
    UpdateRoleSkillState() {
        var t;
        this.MSr.GetGameplayConfig()?.IsSpecial || ((t = this.MSr.GetGameplayLogic()?.GetRole()) ? ("Enable" === (t = t.GetSkillState()) ? (this.PlaySequence("FullEnergy"), AudioSystem_1.AudioSystem.PostEvent("play_ui_goldcatch_efx_energy_full")) : this.PlaySequence("Disable"), "Enable" !== t || this.GetButton(3)?.IsSelfInteractive || EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnGuideTriggerEvent, "DropCatchSkillActive"), this.GetButton(3)?.SetSelfInteractive("Enable" === t), "InSkill" === t ? (this.CQg?.GetFxView()?.PlaySpeedUp(), AudioSystem_1.AudioSystem.SetState("game_sys_fever", "fever")) : (this.CQg?.GetFxView()?.HideSpeedUp(), AudioSystem_1.AudioSystem.SetState("game_sys_fever", "none"))) : Log_1.Log.CheckError() && Log_1.Log.Error("DropCatch", 87, "获取角色失败"))
    }
    UpdateScore() {
        var t = this.MSr.GetCurScore();
        this.GetArtText(6)?.SetText(t.toString());
        for (const i of this.pQg) i.IsFinish = t >= i.Score;
        this.tQg?.RefreshByData(this.pQg)
    }
    UpdateRemainTime() {
        var t = this.MSr.GetGameplayLogic()?.GetRemainingTime() ?? 0,
            t = TimeUtil_1.TimeUtil.GetRemainTimeDataFormat6(t * TimeUtil_1.TimeUtil.Millisecond);
        this.GetText(9)?.SetText(t)
    }
    RefreshCrazyMode(t) {
        this.GetItem(15)?.SetUIActive(t), this.PlaySequence("CrazyMode")
    }
    GetRoleView() {
        return this.CQg
    }
    GetJoystickView() {
        return this.fQg
    }
    async PlayCountDown(t) {
        this.xYg = new DropCatchGameplayCountDownView_1.DropCatchGameplayCountDownView, this.xYg.CloseCallback = () => {
            this.GetItem(21)?.SetUIActive(!0), this.PlaySequence("TimeShow"), t?.()
        }, await this.xYg.CreateThenShowByResourceIdAsync("UiItem_GoldCatchCountdown", this.GetItem(0))
    }
    OnTick(t) {
        this.IJo()
    }
    Pause() {
        this.xYg?.Pause()
    }
    Resume() {
        this.xYg?.Resume()
    }
    odC() {
        var t, i = this.MSr.GetGameplayConfig();
        i && (t = i.IsSpecial && i.IsNeedSettle, this.GetItem(17)?.SetUIActive(t), t) && (t = ModelManager_1.ModelManager.DropCatchModel?.GetGameplayScoreRecord(i.Id) ?? 0, this.GetArtText(18)?.SetText(t.toString()))
    }
    ndC() {
        var t = this.MSr.GetGameplayConfig();
        t && (this.GetItem(20)?.SetUIActive(!t.IsSpecial), this.GetButton(3)?.RootUIComp.SetUIActive(!t.IsSpecial))
    }
    gFm() {
        var t = this.MSr.GetGameplayConfig();
        t && this.GetButton(5)?.RootUIComp.SetUIActive(!t.IsSpecial)
    }
    TyC(t) {
        this.yyC !== t && (this.yyC = t, this.PlayRobotAnimation())
    }
    IyC(t) {
        this.SyC !== t && (this.SyC = t, this.PlayRobotAnimation())
    }
    PlayRobotAnimation() {
        var t = this.EyC[this.SyC][this.yyC];
        this.MyC !== t && (this.MyC = t, this.GetSpine(23)?.SetAnimation(0, t, !0))
    }
    async PlayStartSequence() {
        await this.PlaySequenceAsync(this.UiViewSequence.StartSequenceName)
    }
    IJo() {
        if (Info_1.Info.IsBuildShipping || this.GetText(16)?.SetUIActive(this.MSr.GetEnableDebug()), this.MSr.GetEnableDebug()) {
            var i = this.MSr.GetGameplayLogic()?.GetRole(),
                e = "InSkill" === i.GetSkillState() ? `                    
技能能量消耗:${i.GetSkillReduceEnergy()}                    
技能能量消耗提升间隔:${i.GetSkillReduceEnergyRateInterval()}                    
技能能量消耗提升倍率:` + i.GetSkillReduceEnergyRate() : "";
            let t = "";
            var s = this.MSr.GetGameplayLogic()?.GetGameplayDropItemMgr()?.GetDropPools(),
                h = this.MSr.GetGameplayLogic()?.GetGameplayTimeMgr()?.GetTime();
            if (s && void 0 !== h)
                for (const a of s.values()) h >= a.TimeRange[0] && (1 === a.TimeRange.length || h <= a.TimeRange[1]) && (t += `
ID:` + a.PoolId);
            s = `角色信息:Id:${i.GetRoleId()}                    
角色Size:X:${i.GetRoleSize().X},Y:${i.GetRoleSize().Y}                    
碗Size:X:${i.GetBowlSize().X},Y:${i.GetBowlSize().Y}                    
速度:${i.GetSpeedAttr().GetFinalValue()},能量:${i.GetEnergy()}/${i.GetMaxEnergy()}                    
角色能量获取倍率:${i.GetEnergyGetRate()}                    
角色能量自动回复:${i.GetEnergySelfRecover()}/秒                    
角色护盾时间:${i.GetShieldTime()*TimeUtil_1.TimeUtil.Millisecond}秒                    
角色技能状态:${i.GetSkillState()}${e}                    
生效的掉落物池:                    ${t}                    
关卡信息:Id:${this.MSr.GetCurGameplayId()}                    
区域:MinX:${this.MSr.GetGameplayLogic()?.GetGameplayArea().MinX},MinY:${this.MSr.GetGameplayLogic()?.GetGameplayArea().MinY}                    
MaxX:${this.MSr.GetGameplayLogic()?.GetGameplayArea().MaxX},MaxY:${this.MSr.GetGameplayLogic()?.GetGameplayArea().MaxY}                    
全局分数获取倍率:${this.MSr.GetGameplayLogic().GetAddScoreRate()}                    
全局能量获取倍率:${this.MSr.GetGameplayLogic().GetEnergyGetRate()}                    `;
            this.GetText(16).SetText(s)
        }
    }
}
exports.DropCatchGameplayView = DropCatchGameplayView;
class DropCatchGameplayScoreItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.vEn = !1, this.$pt = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIArtText],
            [1, UE.UIArtText],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ]
    }
    OnStart() {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem)
    }
    Refresh(t) {
        this.GetArtText(0)?.SetText(t.Score.toString()), this.GetArtText(1)?.SetText(t.Score.toString()), this.GetItem(2)?.SetUIActive(!t.IsFinish), this.GetItem(3)?.SetUIActive(t.IsFinish), t.IsFinish && !this.vEn && (this.vEn = !0, this.$pt?.PlaySequence("Bright"))
    }
    OnBeforeDestroy() {
        this.$pt?.Clear()
    }
}
class DropCatchGameplayPanelViewPool {
    constructor() {
        this.RUe = [], this.nYa = new Set, this.wQg = void 0
    }
    Init(t) {
        this.wQg = t
    }
    async GetAsync() {
        let t = this.RUe.pop();
        return t || ((t = await this.wQg()).OnRecycle = () => {
            this.Recycle(t)
        }), this.nYa.add(t), t
    }
    Recycle(t) {
        this.nYa.has(t) && (this.nYa.delete(t), t.Hide(), this.RUe.push(t))
    }
    RecycleAll() {
        for (const t of this.nYa) t.Hide(), this.RUe.push(t);
        this.nYa.clear()
    }
    DestroyAll() {
        for (const t of this.nYa) t.Destroy();
        this.nYa.clear();
        for (const i of this.RUe) i.Destroy();
        this.RUe.length = 0
    }
}
//# sourceMappingURL=DropCatchGameplayView.js.map