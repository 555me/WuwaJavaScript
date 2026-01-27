"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BreakWeaknessPanel = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    TsBaseCharacter_1 = require("../../../../Character/TsBaseCharacter"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    RoleBreakWeaknessComponent_1 = require("../../../../NewWorld/Character/Role/Component/RoleBreakWeaknessComponent"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    InputDistributeController_1 = require("../../../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine"),
    InputMultiKeyItem_1 = require("../../../Common/InputKey/InputMultiKeyItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    HudUnitUtils_1 = require("../../../HudUnit/Utils/HudUnitUtils"),
    hitCaseSocket = new UE.FName("HitCase"),
    CLOSE_ANIM_TIME = 300,
    childType = 17,
    INTERACTION_SHOW_DELAY = 1e3;
class BreakWeaknessPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.jma = new Vector2D_1.Vector2D, this.K0f = void 0, this.fYf = void 0, this.Xte = void 0, this.ldt = [], this.X0f = void 0, this.Qtt = void 0, this._at = void 0, this.uat = void 0, this.cat = void 0, this.mat = !0, this.Y0f = !0, this.z0f = void 0, this.uxn = !1, this.Mit = void 0, this.J0f = 0, this.Bit = !1, this.nZm = !1, this.J8f = void 0, this.IJf = void 0, this.s$f = void 0, this.dat = () => {
            this._at = void 0, this.uat.SetResult(), this.uat = void 0
        }, this.bMe = (i, t) => {
            1 === t && this.Cat()
        }, this._Cu = () => {
            this.Cat()
        }, this.gat = () => {
            this.mat = this.cat.GetChildVisible(childType), this.Lri()
        }, this.zpe = () => {
            this.fat()
        }, this.Sri = (i, t) => {
            if (t) this.yRl(!1);
            else {
                for (const s of this.z0f.DisableTags)
                    if (this.Xte.HasTag(s)) return void this.yRl(!1);
                this.yRl(!0)
            }
        }, this.Jrt = (i, t) => {
            if (t) this.Y0f = !1;
            else {
                for (const s of this.z0f.HiddenTags)
                    if (this.Xte.HasTag(s)) return this.Y0f = !1, void this.Lri();
                this.Y0f = !0
            }
            this.Lri()
        }, this.Z0f = !1, this.Lti = !1, this.GXe = void 0, this.eCf = () => {
            this.GXe = void 0, this.Z0f !== this.Lti && (this.Z0f = this.Lti, this.Z0f ? (this.Show(), this._at && (TimerSystem_1.TimerSystem.Remove(this._at), this._at = void 0, this.uat.SetResult(), this.uat = void 0)) : this.Hide())
        }, this.j3 = void 0, this.rxf = !1, this.q7e = () => {
            var i = this.rxf;
            this.oxf(), i !== this.rxf && this.Lri()
        }
    }
    Init(i) {
        this.Z0f = !1, this.Lti = !1, this.cat = ModelManager_1.ModelManager.BattleUiModel.ChildViewData, this.mat = this.cat.GetChildVisible(childType), this.z0f = ConfigManager_1.ConfigManager.SkillButtonConfig.GetBehaviorCommonButtonConfig(RoleBreakWeaknessComponent_1.BREAK_WEAKNESS_BUTTON_CONFIG_ID), this.Initialize(i)
    }
    async Initialize(i) {
        await this.CreateByResourceIdAsync("UiItem_FightSkillDeathBoss", i, !0), this.Lri()
    }
    OnRegisterComponent() {
        Info_1.Info.IsInTouch() ? (this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture]
        ], this.BtnBindInfo = [
            [0, this._Cu]
        ]) : this.ComponentRegisterInfos = [
            [0, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        Info_1.Info.IsInTouch() || await this.fJm(), this.Ore()
    }
    async fJm() {
        var i = new InputMultiKeyItem_1.InputMultiKeyItem,
            t = this.GetItem(0).GetOwner(),
            t = (await i.CreateByActorAsync(t), this.Qtt = i, {
                ActionOrAxisName: InputMappingsDefine_1.actionMappings.通用交互
            });
        return this.Qtt.RefreshByActionOrAxis(t), this.Qtt.SetActive(!0), !0
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.X0f = this.GetTexture(1), this.Xte && this.Sri(0, !1)
    }
    OnAfterShow() {
        this.SPe?.StopPlayingSequence(), this.SPe?.PlayLevelSequenceByName("Start"), this.uxn = !1, this.Kbe()
    }
    OnAfterHide() {
        this.J8f = void 0, this.IJf = void 0
    }
    Kbe() {
        var i;
        this.X0f && (i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Valid && (i = i.Entity.GetComponent(0).GetRoleConfig()?.WeaponType ?? 1, i = this.z0f.SkillIcons[i - 1], this.Irt(i))
    }
    Irt(t) {
        StringUtils_1.StringUtils.IsEmpty(t) || this.Mit !== t && (0 !== this.J0f && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.J0f), this.Bit = !0, this.Mit = t, this.J0f = ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.Texture, i => {
            this.Bit = !1, this.X0f && this.Mit === t ? i ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱图标加载成功", ["", t]), this.X0f.SetTexture(i), this.X0f.SetUIActive(!0)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱图标加载完成，但是资源为空", ["", t]), this.X0f.SetUIActive(!1)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱图标加载完成, 但是已过期", ["", t])
        }, 103), this.Mit = t, this.Bit) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱图标加载中，隐藏图片", ["", t]), this.X0f.SetUIActive(!1))
    }
    async OnBeforeHideAsync() {
        this.SPe?.StopPlayingSequence(), this.uat && (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "重复调用隐藏"), this.uat.SetResult()), this.uat = new CustomPromise_1.CustomPromise, this._at = TimerSystem_1.TimerSystem.Delay(this.dat, CLOSE_ANIM_TIME), Info_1.Info.IsInTouch() ? this.uxn ? this.SPe?.PlayLevelSequenceByName("Success") : this.SPe?.PlayLevelSequenceByName("Fail") : this.uxn ? this.SPe?.PlayLevelSequenceByName("Pre") : this.SPe?.PlayLevelSequenceByName("Close"), await this.uat.Promise
    }
    OnBeforeDestroy() {
        this.K0f && this.fat(), this._at && (TimerSystem_1.TimerSystem.Remove(this._at), this._at = void 0, this.uat.SetResult(), this.uat = void 0), this.X0f = void 0, this.J8f = void 0, this.kre(), this.tCf(), this.a$f(!0)
    }
    Ore() {
        Info_1.Info.IsInTouch() || InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.通用交互, this.bMe), this.cat.AddCallback(childType, this.gat)
    }
    kre() {
        Info_1.Info.IsInTouch() || InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.通用交互, this.bMe), this.cat.RemoveCallback(childType, this.gat)
    }
    Cat() {
        var i;
        this.K0f?.Valid ? (this.oxf(), this.rxf ? (i = this.K0f.Entity.GetComponent(127))?.IsPawnInteractive() && (i.InteractPawn(), this.uxn = !0) : this.Lri()) : this.fat()
    }
    ShowByEntity(i, t) {
        this.K0f?.Id !== i && ((i = ModelManager_1.ModelManager.CreatureModel.GetEntityById(i)) ? (this.m$e(), this.K0f = i, this.fYf = this.K0f.Entity.GetComponent(92), this._o(), this.Kbe()) : this.fat())
    }
    HideByEntity(i) {
        this.K0f?.Id === i && this.fat()
    }
    _o() {
        var i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        i?.Valid && (this.Xte = i.Entity.GetComponent(215), this.Sri(0, !1), this.Jrt(0, !1)), this.c$e(), this.oxf(), this.kot(), this.Lri(), this.a$f(), ModelManager_1.ModelManager.BattleUiModel.SetExecutionInteractEnable(!0), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(7, 19, !1, !0)
    }
    fat() {
        var i;
        this.m$e(), this.xHe(), this.K0f?.Valid && (this.J8f = this.K0f, i = this.fYf?.TargetSocket, this.IJf = i ? new UE.FName(i) : hitCaseSocket), this.K0f = void 0, this.fYf = void 0, this.Xte = void 0, this.rxf = !1, this.Lri(), this.h$f(), ModelManager_1.ModelManager.BattleUiModel.SetExecutionInteractEnable(!1)
    }
    c$e() {
        if (this.K0f) {
            EventSystem_1.EventSystem.AddWithTarget(this.K0f, EventDefine_1.EEventName.RemoveEntity, this.zpe);
            for (const i of this.z0f.DisableTags) this.iCf(i, this.Sri);
            for (const t of this.z0f.HiddenTags) this.iCf(t, this.Jrt)
        }
    }
    m$e() {
        this.FYe(), this.K0f && EventSystem_1.EventSystem.RemoveWithTarget(this.K0f, EventDefine_1.EEventName.RemoveEntity, this.zpe)
    }
    yRl(i) {
        this.RootItem && (i ? this.RootItem.SetAlpha(1) : this.RootItem.SetAlpha(.5))
    }
    iCf(i, t) {
        var s = this.Xte;
        s && (s = s.ListenForTagAddOrRemove(i, t), this.ldt.push(s))
    }
    FYe() {
        if (this.ldt) {
            for (const i of this.ldt) i.EndTask();
            this.ldt.length = 0
        }
    }
    Tick(i) {
        if (!Info_1.Info.IsInTouch()) return this.IsShowOrShowing || this.IsHiding ? void this.Woi() : this.MVf() ? (this.Woi(), void(this.nZm && this.ehr(!0))) : void 0
    }
    Woi() {
        var i;
        this.RootItem && (this.K0f?.Valid || this.J8f?.Valid) && (i = this.Koi()) && (this.nZm = HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(i, this.jma), this.nZm) && this.RootItem.SetAnchorOffset(this.jma.ToUeVector2D(!0))
    }
    Koi() {
        var i = this.K0f || this.J8f;
        if (i) {
            var t, i = i.Entity.GetComponent(1).Owner;
            if (i instanceof TsBaseCharacter_1.default) return i = i.Mesh, t = (t = this.fYf?.TargetSocket) ? new UE.FName(t) : this.IJf ?? hitCaseSocket, i.D_GetSocketLocation(t)
        }
    }
    Lri() {
        this.rxf && this.mat && this.Y0f && (Info_1.Info.IsInTouch ? this.nZm = !0 : this.Woi(), this.nZm) ? this.ehr(!0) : this.ehr(!1)
    }
    ehr(i) {
        this.Lti = i, this.Lti === this.Z0f ? this.tCf() : this.rCf()
    }
    rCf() {
        this.GXe || (this.GXe = TimerSystem_1.TimerSystem.Next(this.eCf))
    }
    tCf() {
        this.GXe && (TimerSystem_1.TimerSystem.Remove(this.GXe), this.GXe = void 0)
    }
    kot() {
        this.j3 || (this.j3 = TimerSystem_1.TimerSystem.Forever(this.q7e, 200))
    }
    xHe() {
        this.j3 && (TimerSystem_1.TimerSystem.Remove(this.j3), this.j3 = void 0)
    }
    oxf() {
        var i, t, s;
        this.K0f?.Valid && this.fYf && (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Valid && (t = t.Entity.GetComponent(1).ActorLocationProxy, s = this.Koi()) ? (i = t.Z - s.Z) < -this.fYf.UpDistance || i > this.fYf.DownDistance ? (this.rxf = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱Z轴高度超出范围，不显示破弱按钮", ["z", i])) : (i = t.X - s.X, t = t.Y - s.Y, (s = this.fYf.HorizontalDistance) * s < (s = i * i + t * t) ? (this.rxf = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱XY距离超出范围，不显示破弱按钮", ["distance", Math.sqrt(s)])) : this.rxf = !0) : this.rxf = !1
    }
    MVf() {
        return this.rxf && this.mat && this.Y0f
    }
    h$f() {
        this.a$f(), this.s$f = TimerSystem_1.TimerSystem.Delay(() => {
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(7, 19, !0, !0), this.s$f = void 0
        }, INTERACTION_SHOW_DELAY)
    }
    a$f(i = !1) {
        this.s$f && (TimerSystem_1.TimerSystem.Remove(this.s$f), this.s$f = void 0, i) && ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(7, 19, !0, !0)
    }
}
exports.BreakWeaknessPanel = BreakWeaknessPanel;
//# sourceMappingURL=BreakWeaknessPanel.js.map