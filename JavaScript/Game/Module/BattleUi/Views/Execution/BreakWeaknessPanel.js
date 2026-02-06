"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BreakWeaknessPanel = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById"),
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
    childType = 17;
class BreakWeaknessPanel extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.jma = new Vector2D_1.Vector2D, this.Avf = void 0, this.idg = void 0, this.Xte = void 0, this.ldt = [], this.Dvf = void 0, this.Qtt = void 0, this._at = void 0, this.uat = void 0, this.cat = void 0, this.mat = !0, this.Uvf = !0, this.xvf = void 0, this.uxn = !1, this.Mit = void 0, this.Bvf = 0, this.Bit = !1, this.Htf = !1, this.uzf = void 0, this.LCg = void 0, this.Trg = void 0, this.K6g = 0, this.dat = () => {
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
                for (const s of this.xvf.DisableTags)
                    if (this.Xte.HasTag(s)) return void this.yRl(!1);
                this.yRl(!0)
            }
        }, this.Jrt = (i, t) => {
            if (t) this.Uvf = !1;
            else {
                for (const s of this.xvf.HiddenTags)
                    if (this.Xte.HasTag(s)) return this.Uvf = !1, void this.Lri();
                this.Uvf = !0
            }
            this.Lri()
        }, this.kvf = !1, this.Lti = !1, this.GXe = void 0, this.qvf = () => {
            this.GXe = void 0, this.kvf !== this.Lti && (this.kvf = this.Lti, this.kvf ? (this.Show(), this._at && (TimerSystem_1.TimerSystem.Remove(this._at), this._at = void 0, this.uat.SetResult(), this.uat = void 0)) : this.Hide())
        }, this.j3 = void 0, this.$Gf = !1, this.q7e = () => {
            var i = this.$Gf;
            this.WGf(), i !== this.$Gf && this.Lri()
        }
    }
    Init(i, t) {
        this.kvf = !1, this.Lti = !1, this.cat = ModelManager_1.ModelManager.BattleUiModel.ChildViewData, this.mat = this.cat.GetChildVisible(childType), this.xvf = ConfigManager_1.ConfigManager.SkillButtonConfig.GetBehaviorCommonButtonConfig(RoleBreakWeaknessComponent_1.BREAK_WEAKNESS_BUTTON_CONFIG_ID), this.K6g = CommonParamById_1.configCommonParamById.GetFloatConfig("WeaknessInteractionShowDelay"), this.Initialize(i, t)
    }
    async Initialize(i, t) {
        t ? await this.CreateByActorAsync(t.GetOwner()) : await this.CreateByResourceIdAsync("UiItem_FightSkillDeathBoss", i, !0), this.Lri()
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
        Info_1.Info.IsInTouch() || await this.ttf(), this.Ore()
    }
    async ttf() {
        var i = new InputMultiKeyItem_1.InputMultiKeyItem,
            t = this.GetItem(0).GetOwner(),
            t = (await i.CreateByActorAsync(t), this.Qtt = i, {
                ActionOrAxisName: InputMappingsDefine_1.actionMappings.通用交互
            });
        return this.Qtt.RefreshByActionOrAxis(t), this.Qtt.SetActive(!0), !0
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.Dvf = this.GetTexture(1), this.Xte && this.Sri(0, !1)
    }
    OnAfterShow() {
        this.SPe?.StopPlayingSequence(), this.SPe?.PlayLevelSequenceByName("Start"), this.uxn = !1, this.Kbe()
    }
    OnAfterHide() {
        this.uzf = void 0, this.LCg = void 0
    }
    Kbe() {
        var i;
        this.Dvf && (i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Valid && (i = i.Entity.GetComponent(0).GetRoleConfig()?.WeaponType ?? 1, i = this.xvf.SkillIcons[i - 1], this.Irt(i))
    }
    Irt(t) {
        StringUtils_1.StringUtils.IsEmpty(t) || this.Mit !== t && (0 !== this.Bvf && ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this.Bvf), this.Bit = !0, this.Mit = t, this.Bvf = ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.Texture, i => {
            this.Bit = !1, this.Dvf && this.Mit === t ? i ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱图标加载成功", ["", t]), this.Dvf.SetTexture(i), this.Dvf.SetUIActive(!0)) : (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱图标加载完成，但是资源为空", ["", t]), this.Dvf.SetUIActive(!1)) : Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱图标加载完成, 但是已过期", ["", t])
        }, 103), this.Mit = t, this.Bit) && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱图标加载中，隐藏图片", ["", t]), this.Dvf.SetUIActive(!1))
    }
    async OnBeforeHideAsync() {
        this.SPe?.StopPlayingSequence(), this.uat && (Log_1.Log.CheckError() && Log_1.Log.Error("Battle", 17, "重复调用隐藏"), this.uat.SetResult()), this.uat = new CustomPromise_1.CustomPromise, this._at = TimerSystem_1.TimerSystem.Delay(this.dat, CLOSE_ANIM_TIME), Info_1.Info.IsInTouch() ? this.uxn ? this.SPe?.PlayLevelSequenceByName("Success") : this.SPe?.PlayLevelSequenceByName("Fail") : this.uxn ? this.SPe?.PlayLevelSequenceByName("Pre") : this.SPe?.PlayLevelSequenceByName("Close"), await this.uat.Promise
    }
    OnBeforeDestroy() {
        this.Avf && this.fat(), this._at && (TimerSystem_1.TimerSystem.Remove(this._at), this._at = void 0, this.uat.SetResult(), this.uat = void 0), this.Dvf = void 0, this.uzf = void 0, this.kre(), this.Ovf(), this.brg(!0)
    }
    Ore() {
        Info_1.Info.IsInTouch() || InputDistributeController_1.InputDistributeController.BindAction(InputMappingsDefine_1.actionMappings.通用交互, this.bMe), this.cat.AddCallback(childType, this.gat)
    }
    kre() {
        Info_1.Info.IsInTouch() || InputDistributeController_1.InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.通用交互, this.bMe), this.cat.RemoveCallback(childType, this.gat)
    }
    Cat() {
        var i;
        this.Avf?.Valid ? (this.WGf(), this.$Gf ? (i = this.Avf.Entity.GetComponent(129))?.IsPawnInteractive() && (i.InteractPawn(), this.uxn = !0) : this.Lri()) : this.fat()
    }
    ShowByEntity(i, t) {
        this.Avf?.Id !== i && ((i = ModelManager_1.ModelManager.CreatureModel.GetEntityById(i)) ? (this.m$e(), this.Avf = i, this.idg = this.Avf.Entity.GetComponent(94), this._o(), this.Kbe()) : this.fat())
    }
    HideByEntity(i) {
        this.Avf?.Id === i && this.fat()
    }
    _o() {
        var i = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity;
        i?.Valid && (this.Xte = i.Entity.GetComponent(217), this.Sri(0, !1), this.Jrt(0, !1)), this.c$e(), this.WGf(), this.kot(), this.Lri(), this.brg(), ModelManager_1.ModelManager.BattleUiModel.SetExecutionInteractEnable(!0), ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(7, 19, !1, !0)
    }
    fat() {
        var i;
        this.m$e(), this.xHe(), this.Avf?.Valid && (this.uzf = this.Avf, i = this.idg?.TargetSocket, this.LCg = i ? new UE.FName(i) : hitCaseSocket), this.Avf = void 0, this.idg = void 0, this.Xte = void 0, this.$Gf = !1, this.Lri(), this.Rrg(), ModelManager_1.ModelManager.BattleUiModel.SetExecutionInteractEnable(!1)
    }
    c$e() {
        if (this.Avf) {
            EventSystem_1.EventSystem.AddWithTarget(this.Avf, EventDefine_1.EEventName.RemoveEntity, this.zpe);
            for (const i of this.xvf.DisableTags) this.Gvf(i, this.Sri);
            for (const t of this.xvf.HiddenTags) this.Gvf(t, this.Jrt)
        }
    }
    m$e() {
        this.FYe(), this.Avf && EventSystem_1.EventSystem.RemoveWithTarget(this.Avf, EventDefine_1.EEventName.RemoveEntity, this.zpe)
    }
    yRl(i) {
        this.RootItem && (i ? this.RootItem.SetAlpha(1) : this.RootItem.SetAlpha(.5))
    }
    Gvf(i, t) {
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
        if (!Info_1.Info.IsInTouch()) return this.IsShowOrShowing || this.IsHiding ? void this.Woi() : this.cXf() ? (this.Woi(), void(this.Htf && this.ehr(!0))) : void 0
    }
    Woi() {
        var i;
        this.RootItem && (this.Avf?.Valid || this.uzf?.Valid) && (i = this.Koi()) && (this.Htf = HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(i, this.jma), this.Htf) && this.RootItem.SetAnchorOffset(this.jma.ToUeVector2D(!0))
    }
    Koi() {
        var i = this.Avf || this.uzf;
        if (i) {
            var t, i = i.Entity.GetComponent(1).Owner;
            if (i instanceof TsBaseCharacter_1.default) return i = i.Mesh, t = (t = this.idg?.TargetSocket) ? new UE.FName(t) : this.LCg ?? hitCaseSocket, i.D_GetSocketLocation(t)
        }
    }
    Lri() {
        this.$Gf && this.mat && this.Uvf && (Info_1.Info.IsInTouch ? this.Htf = !0 : this.Woi(), this.Htf) ? this.ehr(!0) : this.ehr(!1)
    }
    ehr(i) {
        this.Lti = i, this.Lti === this.kvf ? this.Ovf() : this.Fvf()
    }
    Fvf() {
        this.GXe || (this.GXe = TimerSystem_1.TimerSystem.Next(this.qvf))
    }
    Ovf() {
        this.GXe && (TimerSystem_1.TimerSystem.Remove(this.GXe), this.GXe = void 0)
    }
    kot() {
        this.j3 || (this.j3 = TimerSystem_1.TimerSystem.Forever(this.q7e, 200))
    }
    xHe() {
        this.j3 && (TimerSystem_1.TimerSystem.Remove(this.j3), this.j3 = void 0)
    }
    WGf() {
        var i, t, s;
        this.Avf?.Valid && this.idg && (t = ModelManager_1.ModelManager.SceneTeamModel.GetCurrentEntity)?.Valid && (t = t.Entity.GetComponent(1).ActorLocationProxy, s = this.Koi()) ? (i = t.Z - s.Z) < -this.idg.UpDistance || i > this.idg.DownDistance ? (this.$Gf = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱Z轴高度超出范围，不显示破弱按钮", ["z", i])) : (i = t.X - s.X, t = t.Y - s.Y, (s = this.idg.HorizontalDistance) * s < (s = i * i + t * t) ? (this.$Gf = !1, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "破弱XY距离超出范围，不显示破弱按钮", ["distance", Math.sqrt(s)])) : this.$Gf = !0) : this.$Gf = !1
    }
    cXf() {
        return this.$Gf && this.mat && this.Uvf
    }
    Rrg() {
        this.brg(), this.Trg = TimerSystem_1.TimerSystem.Delay(() => {
            ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(7, 19, !0, !0), this.Trg = void 0
        }, this.K6g)
    }
    brg(i = !1) {
        this.Trg && (TimerSystem_1.TimerSystem.Remove(this.Trg), this.Trg = void 0, i) && ModelManager_1.ModelManager.BattleUiModel.ChildViewData.SetChildVisible(7, 19, !0, !0)
    }
}
exports.BreakWeaknessPanel = BreakWeaknessPanel;
//# sourceMappingURL=BreakWeaknessPanel.js.map