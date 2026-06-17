"use strict";
var _a, __decorate = this && this.__decorate || function (e, t, i, a) {
    var n, o = arguments.length,
        r = o < 3 ? t : null === a ? a = Object.getOwnPropertyDescriptor(t, i) : a;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, i, a);
    else
        for (var l = e.length - 1; 0 <= l; l--)(n = e[l]) && (r = (o < 3 ? n(r) : 3 < o ? n(t, i, r) : n(t, i)) ||
            r);
    return 3 < o && r && Object.defineProperty(t, i, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BattleLinkController = void 0;
const UE = require("ue"),
    ActorSystem_1 = require("../../../../Core/Actor/ActorSystem"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    ControllerBase_1 = require("../../../../Core/Framework/ControllerBase"),
    Net_1 = require("../../../../Core/Net/Net"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    CameraController_1 = require("../../../Camera/CameraController"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    Global_1 = require("../../../Global"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    BulletController_1 = require("../../../NewWorld/Bullet/BulletController"),
    AbilityEvent_1 = require("../../../NewWorld/Character/Common/Component/Abilities/AbilityEvent"),
    GameplayCueController_1 = require(
        "../../../NewWorld/Character/Common/Component/Abilities/GameplayCueSFX/Controller/GameplayCueController"),
    RenderUtil_1 = require("../../../Render/Utils/RenderUtil"),
    UiTimeDilation_1 = require("../../../Ui/Base/UiTimeDilation"),
    UiManager_1 = require("../../../Ui/UiManager"),
    GameModeController_1 = require("../../../World/Controller/GameModeController"),
    BattleUiControl_1 = require("../../BattleUi/BattleUiControl"),
    CombatMessage_1 = require("../../CombatMessage/CombatMessage"),
    BattleLinkDefine_1 = require("./BattleLinkDefine"),
    seqCameraTag = new UE.FName("SequenceCamera"),
    characterTag = new UE.FName("Character");
class BattleLinkController extends ControllerBase_1.ControllerBase {
        static OnInit() {
            return Net_1.Net.Register(18163, this.JAl), Net_1.Net.Register(19572, this.ZAl), !0
        }
        static OnClear() {
            return Net_1.Net.UnRegister(18163), Net_1.Net.UnRegister(19572), this.Nmt(), !0
        }
        static OnPreload() {
            if (ModelManager_1.ModelManager.BattleLinkModel?.CheckInBattleLink()) return this.yWe(), this.PJa(),
                ModelManager_1.ModelManager.BattleLinkModel?.CheckInDreamLink() || ModelManager_1.ModelManager
                .MapRogueModel.GameInfo?.InBattle && ModelManager_1.ModelManager.BattleLinkModel
                .CheckInNewBattleLink() ? ["BattleLinkController", ModelManager_1.ModelManager.BattleLinkModel
                    .PreloadTeamRoleRes()
                ] : void 0
        }
        static OnLeaveLevel() {
            return this.Nmt(), this.Zza = !1, this.awa && (this.awa.SequencePlayer?.IsPlaying() && this.awa
                    .SequencePlayer?.Stop(), ActorSystem_1.ActorSystem.Put("BattleLinkController.OnLeaveLevel", this
                        .awa)), this.awa = void 0, this.j3 && (TimerSystem_1.TimerSystem.Remove(this.j3), this.j3 =
                    void 0, this.eRe()), this.tJa && BattleUiControl_1.BattleUiControl.SetBattleViewVisible(this
                    .tJa), this.tJa = void 0, this.dgl && (UiTimeDilation_1.UiTimeDilation
                    .DeleteWaitSetTimeDilationTag("BattleLinkController.LinkExplosionStart"), GameModeController_1
                    .GameModeController.SetTimeDilation(1)), this.dgl = !1, this.Ash.clear(), this.Dsh = !0, this
                .Mth = void 0, this.vBu = void 0, !(this.SLd = void 0)
        }
        static yWe() {
            if (!this.zHa && (this.zHa = !0, ModelManager_1.ModelManager.BattleLinkModel.CheckInDreamLink() && (
                        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CharUseSkill, this.BJe),
                        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnUpdateSceneTeam, this.dLe)),
                    ModelManager_1.ModelManager.BattleLinkModel.CheckInNewBattleLink() && (EventSystem_1.EventSystem
                        .Add(EventDefine_1.EEventName.CharOnRoleDead, this.pr1), EventSystem_1.EventSystem.Add(
                            EventDefine_1.EEventName.OnRevive, this.vr1)), ModelManager_1.ModelManager
                    .BattleLinkModel.CheckInSpecialBattleLink())) {
                var e = ModelManager_1.ModelManager.CreatureModel?.GetPlayerId() ?? 0,
                    t = ControllerHolder_1.ControllerHolder.FormationDataController.GetPlayerEntity(e);
                if (t) {
                    e = ConfigManager_1.ConfigManager.BattleLinkConfig.GetLinkParam(1);
                    if (e) {
                        this.MLd = new Map;
                        for (var [i, a] of e.LinkBuffRoleMap.entries()) AbilityEvent_1.AbilityEvent.Add(t, 4, i,
                            this.ELd), this.MLd.set(i, a)
                    }
                    this.ILd = t
                }
            }
        }
        static Nmt() {
            if (this.zHa) {
                if (this.zHa = !1, EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.OnUpdateSceneTeam, this
                        .dLe) && EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnUpdateSceneTeam, this
                        .dLe), EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.CharUseSkill, this.BJe) &&
                    EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CharUseSkill, this.BJe), EventSystem_1
                    .EventSystem.Has(EventDefine_1.EEventName.CharOnRoleDead, this.pr1) && EventSystem_1.EventSystem
                    .Remove(EventDefine_1.EEventName.CharOnRoleDead, this.pr1), EventSystem_1.EventSystem.Has(
                        EventDefine_1.EEventName.OnRevive, this.vr1) && EventSystem_1.EventSystem.Remove(
                        EventDefine_1.EEventName.OnRevive, this.vr1), ModelManager_1.ModelManager.BattleLinkModel
                    .CheckInSpecialBattleLink() && this.ILd && this.MLd)
                    for (const e of this.MLd.keys()) AbilityEvent_1.AbilityEvent.Remove(this.ILd, 4, e, this.ELd);
                this.ILd = void 0, this.MLd = void 0
            }
        }
        static PJa() {
            this.awa || (this.awa = ActorSystem_1.ActorSystem.Get(UE.LevelSequenceActor.StaticClass(), MathUtils_1
                .MathUtils.DefaultTransformDouble, void 0, !1))
        }
        static yr1(e, t) {
            this.Sr1?.includes(e) && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnNewLinkStatusChanged,
                ModelManager_1.ModelManager.BattleLinkModel.GetNewLinkStatus())
        }
        static Rsh(t) {
            if (!this.Ash.has(t)) {
                var i = ModelManager_1.ModelManager.CreatureModel.GetPlayerId(),
                    i = ModelManager_1.ModelManager.SceneTeamModel.GetTeamPlayerData(i)
                    .GetCurrentGroup()
                    .GetRoleList();
                let e = 0;
                for (const n of i) {
                    var a = ModelManager_1.ModelManager.CreatureModel.GetEntity(n.CreatureDataId);
                    a.Entity.Id === t && (this.Ash.set(a.Entity.Id, a), Log_1.Log.CheckDebug()) && Log_1.Log.Debug(
                        "Battle", 67, "[BattleLink]缓存Entity成功", ["entityId", t]), this.Ash.has(a.Entity.Id) && (
                        e += 1)
                }
                e === i.length && (this.Dsh = !1)
            }
        }
        static UseLinkSkill(e) {
            var t, i;
            e && (this.Zqi ? ModelManager_1.ModelManager.BattleLinkModel.HasLinkEntityId(e.Id) ? Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Battle", 67, "[BattleLink]触发队友大招失败, 该entity已触发过", ["entityId",
                    e.Id
                ]) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67, "[BattleLink]触发队友大招成功", [
                    "MessageId", this.Zqi
                ], ["entityId", e.Id]), e = e.GetComponent(188), t = MathUtils_1.MathUtils.LongToBigInt(this
                    .Zqi), (i = CommonParamById_1.configCommonParamById.GetLong54Config(
                    "LinkSkillNotifyBuff")) && e.AddBuff(i, {
                    InstigatorId: e.CreatureDataId,
                    Reason: "触发Link大招",
                    PreMessageId: t
                })) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67, "[BattleLink]触发队友大招失败", [
                    "MessageId", this.Zqi
                ]))
        }
        static StartLink(e = 0) {
            e = 0 === e ? TimeUtil_1.TimeUtil.GetServerTimeStamp() : e;
            UiManager_1.UiManager.IsViewOpen("BattleLinkView") ? EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.OnBattleLinkRestart, e) : UiManager_1.UiManager.OpenView("BattleLinkView", e), Log_1
                .Log.CheckDebug() && Log_1.Log.Debug("Battle", 67, "[BattleLink]Link倒计时开始")
        }
        static StopLink() {
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBattleLinkStop), Log_1.Log.CheckDebug() &&
                Log_1.Log.Debug("Battle", 67, "[BattleLink]Link倒计时结束")
        }
        static StartLinkExplosion() {
            this.StopLink(), this.TryPlaySplitScreen()
        }
        static TryPlaySplitScreen() {
            this.Zza || (ModelManager_1.ModelManager.BattleLinkModel?.CheckSplitScreenRes() && this.awa ? (this
                    .Zza = !0, ModelManager_1.ModelManager.BattleLinkModel.PlayRoleAnim(!0), ModelManager_1
                    .ModelManager.BattleLinkModel.GetSplitScreenMainBp()
                    ?.IsA(UE.BP_SplitScreen_New_C.StaticClass()) ? this.j3 = TimerSystem_1.TimerSystem.Delay(
                    () => {
                            this.j3 = void 0, this.t$a()
                        }, 100) : this.eJa(), this.LinkExplosionStart()) : Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("Battle", 67, "[BattleLink]分屏衔接播放失败"))
        }
        static eJa() {
            var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity,
                e = (e && (e = e.GetComponent(23)) && (this.yau = e?.AddCue(BattleLinkDefine_1
                        .LINK_BURST_POST_EFFECT)), BattleLinkDefine_1.LINK_POST_EFFECT_DURATION * TimeUtil_1
                    .TimeUtil.InverseMillisecond);
            this.j3 = TimerSystem_1.TimerSystem.Delay(() => {
                this.j3 = void 0, this.eRe(), this.t$a()
            }, e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67, "[BattleLink]播放分屏衔接")
        }
        static eRe() {
            var e = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity;
            e && (e = e.GetComponent(23)) && e.RemoveCueByHandle(this.yau)
        }
        static t$a() {
            var e = ModelManager_1.ModelManager.BattleLinkModel,
                t = e?.GetSplitScreenMainBp(),
                i = e?.GetSplitScreenSeq();
            t && i && this.awa ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67, "[BattleLink]分屏Seq开始播放"),
                AudioSystem_1.AudioSystem.SetState("sp_rogue_link_vo_reuse_burst", "vo_reuse"), Log_1.Log
                .CheckDebug() && Log_1.Log.Debug("Battle", 42, "[BattleLink]Link分屏开始播放"), e.InitBeforeStart(), e
                .PlayRoleAnim(), AudioSystem_1.AudioSystem.SetState("game_rogue_link_state", "in_link"), Log_1
                .Log.CheckDebug() && Log_1.Log.Debug("Battle", 42, "[BattleLink]Link音乐切入"), e
                .PlayRoleLinkAudio(), this.Mth = new UE.Rotator, e = ControllerHolder_1.ControllerHolder
                .CameraController.MainModel.CameraRotator, this.Mth.Pitch = e.Pitch, this.Mth.Yaw = e.Yaw, this
                .Mth.Roll = e.Roll, CameraController_1.CameraController.MainModel.SequenceCamera.PlayerComponent
                .SetBlendTime(0, 0), CameraController_1.CameraController.MainModel.SequenceCamera
                .PlayerComponent.StopSequence(), e = ModelManager_1.ModelManager.CameraModel.MainModel
                .SequenceCamera.DisplayComponent.CineCamera, this.awa.SetSequence(i), this.GPe.Add(e), this.awa
                .SetBindingByTag(seqCameraTag, this.GPe, !1), this.GPe.Empty(), this.GPe.Add(t), this.awa
                .SetBindingByTag(characterTag, this.GPe, !1), this.GPe.Empty(), CameraController_1
                .CameraController.EnterCameraMode(1), t.SetActorHiddenInGame(!1), t.Start(), this.awa
                .SequencePlayer.OnFinished.Clear(), this.awa.SequencePlayer.OnFinished.Add(this.uwa), this.awa
                .SequencePlayer.Play(), RenderUtil_1.RenderUtil.BeginPSOSyncMode()) : (Log_1.Log.CheckDebug() &&
                Log_1.Log.Debug("Battle", 67, "[BattleLink]分屏Seq播放失败"), this.LinkExplosionEnd())
        }
        static LinkExplosionStart() {
            UiTimeDilation_1.UiTimeDilation.AddWaitSetTimeDilationTag("BattleLinkController.LinkExplosionStart"),
                this.dgl = !0, this.tJa = BattleUiControl_1.BattleUiControl.SetBattleViewInvisible(),
                GameModeController_1.GameModeController.SetTimeDilation(0), Log_1.Log.CheckDebug() && Log_1.Log
                .Debug("Battle", 67, "[BattleLink]分屏假时停开始")
        }
        static LinkExplosionEnd() {
            if (UiTimeDilation_1.UiTimeDilation.DeleteWaitSetTimeDilationTag(
                    "BattleLinkController.LinkExplosionStart"), this.dgl = !1, this.tJa && BattleUiControl_1
                .BattleUiControl.SetBattleViewVisible(this.tJa), this.tJa = void 0, GameModeController_1
                .GameModeController.SetTimeDilation(1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67,
                    "[BattleLink]分屏假时停结束"), ModelManager_1.ModelManager.BattleLinkModel?.ResetLinkSkillStatus(),
                this.Zqi) {
                var i, a = MathUtils_1.MathUtils.LongToBigInt(this.Zqi),
                    n = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity.Entity,
                    o = n.GetComponent(188);
                let e = void 0,
                    t = void 0;
                if (ModelManager_1.ModelManager.BattleLinkModel?.CheckInDreamLink() ? (e = CommonParamById_1
                        .configCommonParamById.GetLong54ArrayConfig("LinkBrustBuffs"), t = CommonParamById_1
                        .configCommonParamById.GetLong54ArrayConfig("LinkBrustBullets")) : (i = ModelManager_1
                        .ModelManager.BattleLinkModel?.GetLinkConfig()) && (e = i.BuffIdsInBrust, t = i
                        .BulletIdsInBrust), e)
                    for (const l of e) {
                        var r = Number(l);
                        o.AddBuff(r, {
                            InstigatorId: o.CreatureDataId,
                            Reason: "Link爆发结束增加buff",
                            PreMessageId: a
                        }), this.vBu || (this.vBu = []), this.vBu.push(r)
                    }
                if (t)
                    for (const s of t) BulletController_1.BulletController.CreateBulletCustomTarget(n, s.toString(),
                        void 0, {}, a)
            }
        }
        static yBu() {
            if (this.vBu && 0 !== this.vBu.length) {
                var e = (ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity?.Entity)
                    ?.GetComponent(188);
                if (e) {
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67,
                        "[BattleLink]离开Link爆发状态, 开始移除Link爆发Buff");
                    for (const t of this.vBu) e.RemoveBuff(t, -1, "离开Link爆发状态移除buff")
                }
                this.vBu.length = 0
            }
        }
        static SetPlayerUltraSkillEnable(e) {
            var t = Global_1.Global.BaseCharacter?.CharacterActorComponent?.Entity?.GetComponent(221);
            t && (e ? t.RemoveTag(-732810197) : t.AddTag(-732810197))
        }
        static ShowLinkButton(e, t) {
            UiManager_1.UiManager.GetViewByName("BattleView")
                .ShowLinkButton(e), t && (ModelManager_1.ModelManager.BattleLinkModel.SetNewLinkGmTest(e), this
                .Nmt(), this.yWe())
        }
        static RefreshAliveRoleIdList() {
            let e = ModelManager_1.ModelManager.SceneTeamModel?.GetTeamRoleConfigIdList(!1, !0);
            if (e) {
                var t = ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems();
                const a = [];
                for (const n of t) {
                    var i = ConfigManager_1.ConfigManager.RoleConfig.GetBaseRoleId(n.GetConfigId);
                    i && n.IsDead() && a.push(i)
                }
                e = e.filter(e => !a.includes(e)), ModelManager_1.ModelManager.BattleLinkModel.SetRoleIdList(e),
                    ModelManager_1.ModelManager.BattleLinkModel.ResetMainBp()
            }
        }
        static GetIsInLinkExplosion() {
            return this.dgl
        }
        static SetMessageId(e) {
            this.Zqi = e
        }
        static GetMessageId() {
            return this.Zqi
        }
        static OnNewLinkStateNotify(e, t, i) {
            var a = i?.$8n ?? 0;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67, "[BattleLink]接收Link状态改变通知", ["status", t.lMs], [
                "msgId", a
            ]), e?.Valid && (this.SetMessageId(a), ModelManager_1.ModelManager.BattleLinkModel
                ?.HandleNewLinkStateNotify(t, i), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnNewLinkStatusChanged, Number(t.lMs)), t.lMs === Protocol_1.Aki.Protocol.qn1.Proto_Burst ?
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBattleLinkStatusChanged, 4) :
                EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnBattleLinkStatusChanged, 0))
        }
        static OnExitLinkBurst() {
            AudioSystem_1.AudioSystem.SetState("game_rogue_link_state", "not_in_link"), Log_1.Log.CheckDebug() &&
                Log_1.Log.Debug("Battle", 42, "[BattleLink]Link音乐切出"), this.yBu()
        }
        static RequestNewLinkBurst() {
            var e, t;
            void 0 !== this.Zqi && (e = ModelManager_1.ModelManager.SceneTeamModel?.GetCurrentEntity?.Entity) && (
                t = MathUtils_1.MathUtils.LongToBigInt(this.Zqi), CombatMessage_1.CombatNet.Send(29617, e,
                    Protocol_1.Aki.Protocol.kn1.create(), t), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                    "Battle", 67, "[BattleLink]Link爆发请求", ["msgId", t]), this.SLd ? (ModelManager_1.ModelManager
                    .BattleLinkModel.SetRoleIdList(this.SLd), ModelManager_1.ModelManager.BattleLinkModel
                    .ResetMainBp()) : this.RefreshAliveRoleIdList(), this.TryPlaySplitScreen())
        }
        static async NewLinkBurstTest() {
            this.w8c || (this.w8c = !0, this.PJa(), this.SLd ? (await this.PreloadRes(1), ModelManager_1
                .ModelManager.BattleLinkModel.SetRoleIdList(this.SLd), ModelManager_1.ModelManager
                .BattleLinkModel.ResetMainBp()) : (this.RefreshAliveRoleIdList(), await ModelManager_1
                .ModelManager.BattleLinkModel.PreloadRes()
                .Promise), this.TryPlaySplitScreen(), this.w8c = !1)
        }
        static async PreloadRes(e) {
            ModelManager_1.ModelManager.BattleLinkModel.SetPreloadConfigId(e);
            e = ModelManager_1.ModelManager.BattleLinkModel.PreloadRes();
            return await e.Promise, e.IsFulfilled()
        }
    }(_a = BattleLinkController)
    .zHa = !1, BattleLinkController.tJa = void 0, BattleLinkController.Zqi = void 0, BattleLinkController.Zza = !1,
    BattleLinkController.yau = GameplayCueController_1.INVALID_CUE_HANDLE, BattleLinkController.awa = void 0,
    BattleLinkController.GPe = UE.NewArray(UE.Actor), BattleLinkController.Mth = void 0, BattleLinkController.j3 =
    void 0, BattleLinkController.Ash = new Map, BattleLinkController.Dsh = !0, BattleLinkController.dgl = !1,
    BattleLinkController.Sr1 = [], BattleLinkController.vBu = void 0, BattleLinkController.ILd = void 0,
    BattleLinkController.MLd = void 0, BattleLinkController.SLd = void 0, BattleLinkController.w8c = !1,
    BattleLinkController.BJe = (e, t, i) => {
        _a.Dsh && !_a.Ash.has(e) && _a.Rsh(e);
        var a = _a.Ash.get(e);
        a ? 3 === (a.Entity?.GetComponent(45)
                ?.GetSkillInfo(t))
            ?.SkillGenre && ModelManager_1.ModelManager.BattleLinkModel.CanUseLinkSkill(e) && (ModelManager_1
                .ModelManager.BattleLinkModel.AddLinkEntityId(e), EventSystem_1.EventSystem.Emit(EventDefine_1
                    .EEventName.OnBattleLinkStop), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                    .OnBattleLinkStatusChanged, 3)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67,
                "[BattleLink]EntityCache中找不到entity", ["entityId", e])
    }, BattleLinkController.dLe = () => {
        if (ModelManager_1.ModelManager.BattleLinkModel.CheckInNewBattleLink()) {
            _a.Sr1.length = 0;
            for (const i of ModelManager_1.ModelManager.SceneTeamModel.GetTeamItems()) {
                var e = i.EntityHandle?.Entity?.Id ?? 0;
                e && _a.Sr1.push(e)
            }
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnNewLinkStatusChanged, ModelManager_1.ModelManager
                .BattleLinkModel.GetNewLinkStatus())
        } else {
            var t = ModelManager_1.ModelManager.SceneTeamModel?.GetTeamRoleConfigIdList(!1, !0);
            t && (ModelManager_1.ModelManager.BattleLinkModel.SetRoleIdList(t), ModelManager_1.ModelManager
                .BattleLinkModel.ResetMainBp()), _a.Ash.clear(), _a.Dsh = !0
        }
    }, BattleLinkController.pr1 = e => {
        _a.yr1(e, !0)
    }, BattleLinkController.vr1 = e => {
        _a.yr1(e.Id, !1)
    }, BattleLinkController.ELd = (t, e) => {
        t = _a.MLd?.get(t);
        if (t && (_a.SLd || (_a.SLd = []), !_a.SLd.includes(t))) {
            let e = t;
            var i, a = ConfigManager_1.ConfigManager.BattleLinkConfig.GetLinkParam(1);
            a?.ChangeGenderMap.has(t) && (i = ConfigManager_1.ConfigManager.RoleConfig.GetMainRoleById(t)) && i
                .Gender !== ModelManager_1.ModelManager.PlayerInfoModel.GetPlayerGender() && (i = a.ChangeGenderMap.get(
                    t)) && (e = i), _a.SLd.includes(e) || _a.SLd.splice(0, 0, e), 3 < _a.SLd.length && (_a.SLd.length =
                    3)
        }
    }, BattleLinkController.uwa = () => {
        _a.Zza = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 67, "[BattleLink]分屏Seq播放结束"), AudioSystem_1
            .AudioSystem.SetState("sp_rogue_link_vo_reuse_burst", "none"), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
                "Battle", 42, "[BattleLink]Link分屏播放结束");
        var e = ModelManager_1.ModelManager.BattleLinkModel?.GetSplitScreenMainBp(),
            e = (e?.End(), e?.SetActorHiddenInGame(!0), ModelManager_1.ModelManager.CameraModel.MainModel.SequenceCamera
                .DisplayComponent.CineCamera);
        e.GetAttachParentActor() && e.K2_DetachFromActor(), CameraController_1.CameraController.ExitCameraMode(1), _a
            .Mth && (CameraController_1.CameraController.MainModel.FightCamera.LogicComponent.SetRotation(_a.Mth), _a
                .Mth = void 0), _a.LinkExplosionEnd(), RenderUtil_1.RenderUtil.EndPSOSyncMode()
    }, BattleLinkController.JAl = e => {
        ModelManager_1.ModelManager.BattleLinkModel?.HandleLinkingStateNotify(e), Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("Battle", 67, "[BattleLink]接收Link状态改变通知", ["status", e.sT_], ["msgId", e._Vn])
    }, BattleLinkController.ZAl = e => {
        ModelManager_1.ModelManager.BattleLinkModel?.HandleLinkExitNotify(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug(
            "Battle", 67, "[BattleLink]接收Link退出通知", ["status", e.sT_], ["reason", e.x9n]), _a.OnExitLinkBurst()
    }, __decorate([CombatMessage_1.CombatNet.Listen("Bn1", !1)], BattleLinkController, "OnNewLinkStateNotify", null),
    exports.BattleLinkController = BattleLinkController;
//# sourceMappingURL=BattleLinkController.js.map
