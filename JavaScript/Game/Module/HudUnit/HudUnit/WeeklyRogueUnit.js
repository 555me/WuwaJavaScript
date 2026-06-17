"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueUnit = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ResourceSystem_1 = require("../../../../Core/Resource/ResourceSystem"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    CombineKeyItem_1 = require("../../BattleUi/Views/KeyItem/CombineKeyItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    HudUnitBase_1 = require("../HudUnitBase"),
    CLOSE_ANIM_TIME = 550;
class WeeklyRogueUnit extends HudUnitBase_1.HudUnitBase {
    constructor() {
        super(...arguments), this.SPe = void 0, this.x8c = void 0, this.oNu = void 0, this.edt = void 0, this
            .Nll = void 0, this.m1t = void 0, this.eHr = 0, this.bst = void 0, this.p2a = 0, this.sNu = 0, this
            .aNu = void 0, this.SNu = void 0, this.Cdt = ResourceSystem_1.ResourceSystem.InvalidId, this.uat =
            void 0, this.j3 = void 0, this.Nml = !1, this.lgu = () => {
                this.Hwc()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], Info_1.Info.IsInTouch() || this.ComponentRegisterInfos.push([6, UE.UIItem])
    }
    async OnBeforeStartAsync() {
        var e;
        Info_1.Info.IsInTouch() || (e = this.GetItem(6), this.x8c = new CombineKeyItem_1.CombineKeyItem,
            await this.x8c.CreateByActorAsync(e.GetOwner()), this.x8c.SetUiActive(!1))
    }
    OnStart() {
        super.OnStart(), this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this
            .InitTweenAnim(5), this.GetItem(4)
            ?.SetAlpha(1), this.sNu = ModelManager_1.ModelManager.WeeklyRogueModel.GetArtifactBuffId(), 0 !==
            this.sNu && (this.aNu = ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRogueWeeklyBuffPool(this
                .sNu));
        var i = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityData.GetCycleConfig()
            ?.BattleBuffIdMap;
        if (i) {
            let e = i.get(this.sNu);
            e = e || i.get(0), this.eHr = e ?? 0
        }
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("WeeklyRogue", 17, "link进度监听的buff", ["BuffId", this.eHr]),
            this.oNu = this.GetTexture(0), this.edt = this.GetItem(1), this.Nll = new UE.Rotator(0, 0, 0),
            Info_1.Info.IsInTouch() || this.x8c?.SetUiActive(!0), this.Kbe()
    }
    Kbe() {
        const i = this.GetTexture(2);
        i.SetUIActive(!1);
        var e = this.aNu?.ButtonIcon;
        e ? this.Cdt = ResourceSystem_1.ResourceSystem.LoadAsync(e, UE.Texture2D, e => {
            this.Cdt = ResourceSystem_1.ResourceSystem.InvalidId, e && (i.SetUIActive(!0), i.SetTexture(
                e))
        }, 103, this.MemoryTag) : Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyRogue", 17, "神器图标路径为空", [
            "神器Id", this.sNu
        ])
    }
    OnBeforeShow() {
        super.OnBeforeShow(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.BattleUiCurRoleDataChanged,
            this.lgu), this.Hwc(), this.SPe.PlaySequencePurely("Start"), this.MNu();
        var e, i, t = this.SNu?.BuffTriggerActionName,
            t = (t ? (this.x8c?.RefreshAction(t), this.x8c?.SetUiActive(!0)) : this.x8c?.SetUiActive(!1), this
                .SNu?.BuffTriggerTagId);
        t ? (e = ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRogueWeekTagConfig(t)) ? (e = e.Name, i =
                this.GetText(3), LguiUtil_1.LguiUtil.SetLocalTextNew(i, e), i = MultiTextLang_1
                .configMultiTextLang.GetLocalTextNew(e) ?? e, ControllerHolder_1.ControllerHolder
                .GenericPromptController.ShowPromptByCode("WeeklyRogueUseArtifact", [i]), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("WeeklyRogue", 17, "神器触发", ["神器Id", this.sNu], ["triggerTag", e])
                ) : Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyRogue", 17, "神器触发tag缺少配置", [
                "BuffTriggerTagId", t
            ]) : Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyRogue", 17, "神器触发tag为空", ["神器Id", this.sNu])
    }
    Hwc() {
        var e = ModelManager_1.ModelManager.BattleUiModel.GetCurRoleData();
        e && (this.m1t = e.BuffComponent)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.BattleUiCurRoleDataChanged, this.lgu)
    }
    OnBeforeDestroy() {
        this.StopTweenAnim(5), super.OnBeforeDestroy(), this.SPe?.Clear(), this.SPe = void 0, this.Cdt !==
            ResourceSystem_1.ResourceSystem.InvalidId && (ResourceSystem_1.ResourceSystem.CancelAsyncLoad(this
                .Cdt), this.Cdt = ResourceSystem_1.ResourceSystem.InvalidId), this.XWu(), this.BCe()
    }
    async OnBeforeHideAsync() {
        this.SPe.StopCurrentSequence(), this.SPe.PlaySequencePurely("Close"), this.XWu(), this.BCe(), this.uat =
            new CustomPromise_1.CustomPromise, this.j3 = TimerSystem_1.TimerSystem.Delay(() => {
                this.j3 = void 0, this.XWu()
            }, CLOSE_ANIM_TIME), await this.uat.Promise
    }
    XWu() {
        this.uat && (this.uat.SetResult(), this.uat = void 0)
    }
    BCe() {
        this.j3 && (TimerSystem_1.TimerSystem.Remove(this.j3), this.j3 = void 0)
    }
    MNu() {
        var e = ModelManager_1.ModelManager.WeeklyRogueModel.GetBuffIdListByType(4);
        0 < e.length ? this.SNu = ConfigManager_1.ConfigManager.WeeklyRogueConfig.GetRogueWeeklyBuffPool(e[0]) :
            this.SNu = this.aNu
    }
    Tick(e) {
        super.Tick(e), this.IsShowOrShowing && (this.bst && this.m1t?.GetBuffByHandle(this.p2a) || (this.bst =
            this.m1t?.GetBuffById(this.eHr), this.p2a = this.bst?.Handle ?? 0), this.bst ? (e = this.bst
            .GetRemainDuration(), this.x_t(e / this.bst.Duration), this.bMc(e < 1)) : this.x_t(0))
    }
    x_t(e) {
        this.Nll.Yaw = -360 * e, this.edt?.SetUIRelativeRotation(this.Nll), this.oNu?.SetFillAmount(e)
    }
    bMc(e) {
        this.Nml !== e && ((this.Nml = e) ? this.PlayTweenAnim(5) : (this.StopTweenAnim(5), this.GetItem(4)
            ?.SetAlpha(1)))
    }
}
exports.WeeklyRogueUnit = WeeklyRogueUnit;
//# sourceMappingURL=WeeklyRogueUnit.js.map
