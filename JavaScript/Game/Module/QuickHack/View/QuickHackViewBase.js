"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.QuickHackViewBase = exports.QuickHackTargetItem = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../Core/Common/Info"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    MathUtils_1 = require("../../../../Core/Utils/MathUtils"),
    StringUtils_1 = require("../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    PublicUtil_1 = require("../../../Common/PublicUtil"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiSequencePlayer_1 = require("../../../Ui/Base/UiSequencePlayer"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    InputManager_1 = require("../../../Ui/Input/InputManager"),
    InputDistributeDefine_1 = require("../../../Ui/InputDistribute/InputDistributeDefine"),
    UiProhibitFightInputCenter_1 = require("../../../Ui/InputDistribute/UiProhibit/UiProhibitFightInputCenter"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    QuickHackController_1 = require("../QuickHackController"),
    QuickHackDefine_1 = require("../QuickHackDefine"),
    QuickHackUitl_1 = require("../QuickHackUitl"),
    QuickHackRamBar_1 = require("./QuickHackRamBar"),
    QuickHackSkillPanel_1 = require("./QuickHackSkillPanel");
class QuickHackTargetItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [3, UE.UIText]
        ]
    }
    RefreshTitle(i) {
        this.GetText(3)
            .SetText(i)
    }
}
exports.QuickHackTargetItem = QuickHackTargetItem;
class QuickHackViewBase extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.$pt = void 0, this._xp = void 0, this.Swc = void 0, this.qGp = 0, this.Kti =
            void 0, this.FQd = !1, this.tXC = void 0, this.cxp = !1, this.Pzp = void 0, this._$p = -1, this
            .KM0 = !1, this.QM0 = !1, this.eFC = (i, t) => {
                var i = MathUtils_1.MathUtils.Clamp(i, 0, t),
                    t = i / t,
                    i = MathUtils_1.MathUtils.Clamp(i * MathUtils_1.MathUtils.MillisecondToSecond, 0, TimeUtil_1
                        .TimeUtil.Minute),
                    e = Math.floor(i),
                    i = Math.floor(100 * (i - e)),
                    e = e.toString()
                    .padStart(2, "0"),
                    i = i.toString()
                    .padStart(2, "0");
                this.GetSprite(this.GetUiComponentType(11))
                    .SetFillAmount(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(this.GetUiComponentType(
                        12)), QuickHackDefine_1.QUICK_HACK_DURATION_LIMIT_TEXT, e, i)
            }, this.zGC = i => {
                var i = Math.floor(i),
                    t = Math.floor(ModelManager_1.ModelManager.QuickHackModel.RamManager?.GetMaxRam() ?? 0);
                this.dxp(i, t, !0)
            }, this.ZGC = i => {
                var t = Math.floor(ModelManager_1.ModelManager.QuickHackModel.RamManager?.GetCurrentRam() ?? 0),
                    i = Math.floor(i);
                this.dxp(t, i)
            }, this.tFC = () => {
                this.iFC(!0)
            }, this.rFC = () => {
                this.iFC(!1)
            }, this.sXC = i => {
                this.aXC(i), this.NGp()
            }, this.AIf = (i, t) => {
                this.Pzp?.IsValid() && "Sequence_Start" === t && this.Pzp.Play()
            }, this.OnShowMouseCursor = i => {
                this.UpdateKeyItem()
            }, this.UpdateKeyItem = () => {
                this.GetItem(this.GetUiComponentType(18))
                    .SetUIActive(Info_1.Info.IsInKeyBoard() && !InputManager_1.InputManager.IsShowMouseCursor())
            }
    }
    async OnBeforeStartAsync() {
        this.Kti = new QuickHackTargetItem, await this.Kti.CreateThenShowByActorAsync(this.GetItem(this
                .GetUiComponentType(13))
            .GetOwner());
        const t = new CustomPromise_1.CustomPromise;
        ResourceSystem_1.ResourceSystem.LoadAsync(QuickHackDefine_1.QUICK_HACK_RAM_SELECTED_CURVE, UE
                .CurveFloat, i => {
                    this._xp = new QuickHackRamBar_1.QuickHackRamBar, this._xp.Init(this.GetSprite(this
                            .GetUiComponentType(14)), this.GetSprite(this.GetUiComponentType(15)), this
                        .GetSprite(this.GetUiComponentType(16)), this.GetSprite(this.GetUiComponentType(
                        17)), this.GetItem(this.GetUiComponentType(0)), i), t.SetResult()
                }), await t.Promise, this.Swc = new QuickHackSkillPanel_1.QuickHackSkillPanel, await this.Swc
            .InitSkillItemsAsync(this.GetSkillItems())
    }
    OnStart() {
        this.$pt = new UiSequencePlayer_1.UiSequencePlayer(this.RootItem), this.RootActor.OnSequencePlayEvent
            .Bind(this.AIf);
        var i = this.GetVerticalLayout(this.GetUiComponentType(1));
        this.Pzp = i.GetOwner()
            .GetComponentByClass(UE.UIInturnAnimController.StaticClass())
    }
    OnBeforeShow() {
        var i, t, e = ModelManager_1.ModelManager.QuickHackModel,
            s = e.RamManager;
        s && (t = 0 < (i = e.DurationLimitTotalTime), this.GetItem(this.GetUiComponentType(10))
            .SetUIActive(t), t && this.eFC(e.DurationLimitRemainTime, i), t = Math.floor(s.GetCurrentRam()),
            e = Math.floor(s.GetMaxRam()), this.dxp(t, e), this.XM0(), QuickHackController_1
            .QuickHackController.UpdateLockTarget(0), this.iFC(!0, !0), this.mxp(), this.UpdateKeyItem(),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnShowMouseCursor, this
                .OnShowMouseCursor), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName
                .InputControllerChange, this.UpdateKeyItem), EventSystem_1.EventSystem.Add(EventDefine_1
                .EEventName.OnQuickHackAllSkillChange, this.tFC), EventSystem_1.EventSystem.Add(
                EventDefine_1.EEventName.OnQuickHackSelectSkillChange, this.rFC), EventSystem_1.EventSystem
            .Add(EventDefine_1.EEventName.OnQuickHackDurationLimitChange, this.eFC), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnQuickHackCurrentRamChange, this.zGC), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnQuickHackMaxRamChange, this.ZGC),
            UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.RegisterExtraRefreshData(this.Info.Name,
                this), ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag(), this
            .RefreshInput(!0))
    }
    OnBeforeHide() {
        this.tXC?.UnRegisterOnCheckSkillCanUse(this.sXC), this.tXC = void 0, EventSystem_1.EventSystem.Remove(
                EventDefine_1.EEventName.OnShowMouseCursor, this.OnShowMouseCursor), EventSystem_1.EventSystem
            .Remove(EventDefine_1.EEventName.InputControllerChange, this.UpdateKeyItem), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnQuickHackAllSkillChange, this.tFC), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnQuickHackSelectSkillChange, this.rFC), EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.OnQuickHackDurationLimitChange, this.eFC),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuickHackCurrentRamChange, this.zGC),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuickHackMaxRamChange, this.ZGC),
            UiProhibitFightInputCenter_1.UiProhibitFightInputCenter.UnRegisterExtraRefreshData(this.Info.Name),
            ControllerHolder_1.ControllerHolder.InputDistributeController.RefreshInputTag(), this.RefreshInput(!
                1)
    }
    UseCurrentSkill() {
        var i = ModelManager_1.ModelManager.QuickHackModel,
            t = i.CurrentSkillList,
            i = i.CurrentSelectSkill;
        return !(!i || !t || (t = t.indexOf(i)) < 0 || (i.GetSkillCanUseInfo()
            .IsSuccess ? !QuickHackController_1.QuickHackController.UseCurrentSkill() || (this.Swc
                ?.GetItem(t)
                ?.PlayUseSkillSequence(), 0) : (this.Swc?.GetItem(t)
                ?.PlayDisableSequence(), 1)))
    }
    OnBeforeDestroy() {
        this.$pt?.Clear(), this.$pt = void 0, this._xp?.Clear(), this._xp = void 0, this.Swc = void 0, this
            .Pzp = void 0
    }
    OnTick(i) {
        QuickHackController_1.QuickHackController.UpdateLockTarget(i), this.mxp(), this.u$p(), this._xp
            ?.TickRamBar(i)
    }
    dxp(i, t, e = !1) {
        this._xp?.RefreshRam(i, t, e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(this.GetUiComponentType(
            2)), QuickHackDefine_1.QUICK_HACK_RAM_TITLE_TEXT, i, t)
    }
    mxp() {
        var i = QuickHackController_1.QuickHackController.GetClosestOnScreenTarget(),
            t = void 0 !== i;
        t !== this.FQd && ((this.FQd = t) ? (this.$pt.StopSequenceByKey("CheckOut"), this.$pt
            .PlaySequencePurely("CheckIn")) : (this.$pt.StopSequenceByKey("CheckIn"), this.$pt
            .PlaySequencePurely("CheckOut"))), this.Kti && (t ? (t = i.Id) !== this.qGp && (this.qGp = t, !(
            i = (t = i.Entity.GetComponent(0))
            .GetEntityTidName()) || (i = PublicUtil_1.PublicUtil.GetConfigTextByKey(i),
            StringUtils_1.StringUtils.IsBlank(i)) ? this.Kti.SetActive(!1) : (t = (t = t
            .GetMonsterComponent()
            ?.BossViewConfig?.TidBossSubTitle) ? i + PublicUtil_1.PublicUtil.GetConfigTextByKey(
            t) : i, this.Kti.SetActive(!0), this.Kti.RefreshTitle(t))) : (this.qGp = 0, this.Kti
            .SetActive(!1)))
    }
    u$p() {
        var i, t, e = this.c$p();
        e !== this._$p && (i = 0 < (this._$p = e), this.KM0 !== i && (this.KM0 = i, this.XM0()), (t = this
                .GetText(this.GetUiComponentType(9)))
            .SetUIActive(i), i) && LguiUtil_1.LguiUtil.SetLocalTextNew(t, QuickHackDefine_1
            .QUICK_HACK_SKILL_UPLOAD_TEXT, (e * MathUtils_1.MathUtils.MillisecondToSecond)
            .toFixed(1))
    }
    c$p() {
        var i = ModelManager_1.ModelManager.QuickHackModel.TargetSelector?.GetLockTargetInfo();
        if (i && void 0 !== i.HackType)
            for (const t of i.Targets) return t.Entity?.GetComponent(370)
                ?.GetUploadTime() ?? 0;
        return 0
    }
    iFC(i, t = !1) {
        this.NGp();
        var e = ModelManager_1.ModelManager.QuickHackModel,
            s = e.CurrentSkillList,
            e = e.CurrentSelectSkill;
        this.Swc && s && 0 !== s?.length && e ? (i && (this.Swc.RefreshByData(s), this.gxp(!0, t)), this.tXC
            ?.UnRegisterOnCheckSkillCanUse(this.sXC), this.tXC = e, this.aXC(e.GetSkillCanUseInfo()), e
            .RegisterOnCheckSkillCanUse(this.sXC), 0 <= (i = s.indexOf(e)) && this.Swc.Select(i), s = e
            .GetConfig(), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(this.GetUiComponentType(5)), s
                .SkillName), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(this.GetUiComponentType(6)), s
                .SkillTag), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(this.GetUiComponentType(7)), s
                .SkillDescribe), i = s.Duration, this.QM0 !== (e = 0 < i) && (this.QM0 = e, this.XM0()), (
                s = this.GetText(this.GetUiComponentType(8)))
            .SetUIActive(e), e && LguiUtil_1.LguiUtil.SetLocalTextNew(s, QuickHackDefine_1
                .QUICK_HACK_SKILL_DURATION_TEXT, (i * MathUtils_1.MathUtils.MillisecondToSecond)
                .toFixed(1))) : (this.tXC?.UnRegisterOnCheckSkillCanUse(this.sXC), this.tXC = void 0, this
            .gxp(!1, t))
    }
    XM0() {
        this.KM0 || this.QM0 ? this.GetItem(this.GetUiComponentType(19))
            .SetUIActive(!0) : this.GetItem(this.GetUiComponentType(19))
            .SetUIActive(!1)
    }
    gxp(i, t = !1) {
        (t || i !== this.cxp || i) && ((this.cxp = i) ? (this.$pt.StopSequenceByKey("Close01", !1, !0), this.$pt
            .StopSequenceByKey("Start02", !1, !0), this.$pt.PlaySequencePurely("Start02")) : (this.$pt
            .StopSequenceByKey("Start02"), this.$pt.PlaySequencePurely("Close01"), t && this.$pt
            .StopSequenceByKey("Close01", !1, !0)))
    }
    CheckCondition() {
        return !InputManager_1.InputManager.IsShowMouseCursor() || !Info_1.Info.IsInKeyBoard()
    }
    GetDistributeTags() {
        return this.GetInputDistributeTags()
    }
    GetInputDistributeTags() {
        return [InputDistributeDefine_1.inputDistributeTagDefine.FightInputRoot.AxisInput.CameraInput
            .CameraRotationTag, InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.MouseInputTag,
            InputDistributeDefine_1.inputDistributeTagDefine.UiInputRoot.NavigationTag
        ]
    }
    aXC(i) {
        var t = i.IsSuccess,
            e = !t;
        this.GetItem(this.GetUiComponentType(3))
            .SetUIActive(e), e && (e = QuickHackUitl_1.QuickHackUtil.GetFailTextIdByCondition(i
                .FailConditionType), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(this
                .GetUiComponentType(4)), e)), this.OnUpdateCurrentSkillCanUse(t)
    }
    OnUpdateCurrentSkillCanUse(i) {}
    NGp() {
        var i, t;
        this._xp && ((i = ModelManager_1.ModelManager.QuickHackModel.CurrentSelectSkill) ? (t = i
            .GetSkillCanUseInfo(), this._xp.SelectRam(t.IsSuccess ? i.GetConfig()
                .RamCost : 0)) : this._xp.SelectRam(0))
    }
}
exports.QuickHackViewBase = QuickHackViewBase;
//# sourceMappingURL=QuickHackViewBase.js.map
