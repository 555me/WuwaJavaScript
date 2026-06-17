"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MissionItem = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../Core/Common/Info"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    InputSettings_1 = require("../../../../InputSettings/InputSettings"),
    InputSettingsManager_1 = require("../../../../InputSettings/InputSettingsManager"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase"),
    InputMappingsDefine_1 = require("../../../../Ui/InputDistribute/InputMappingsDefine"),
    ConfirmBoxDefine_1 = require("../../../ConfirmBox/ConfirmBoxDefine"),
    ParentStepItem_1 = require("./ParentStepItem");
class MissionItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.eZC = void 0, this.pct = !1, this.rZC = () => {
            var e = this.GetItem(11),
                t = this.GetText(2),
                n = this.GetSprite(10);
            if ("MainLine" !== ModelManager_1.ModelManager.SlidingBlocksModel.GameData.PlayMode) t
                .SetUIActive(!1), e.SetUIActive(!1), n.SetUIActive(!1);
            else {
                var i = ConfigManager_1.ConfigManager.TextConfig.GetTextById("ChallengeAgain");
                if (Info_1.Info.IsInKeyBoard()) {
                    var r = InputSettingsManager_1.InputSettingsManager.GetActionBinding(
                        InputMappingsDefine_1.actionMappings.玩法放弃);
                    if (!r) return void e.SetUIActive(!1);
                    var r = r.GetPcKey();
                    if (!r) return e.SetUIActive(!1), void(Log_1.Log.CheckError() && Log_1.Log.Error(
                        "SlidingBlocks", 18, "pcKey为空", ["actionMapping", InputMappingsDefine_1
                            .actionMappings.玩法放弃
                        ]));
                    var r = `<texture=${r.GetKeyIconPath()}/>` + i;
                    t.SetText(r)
                } else Info_1.Info.IsInGamepad() ? (r = this.Nct(InputMappingsDefine_1.actionMappings.玩法放弃,
                    i) ?? i, t.SetText(r)) : (r = ConfigManager_1.ConfigManager.TextConfig.GetTextById(
                    "ChallengeAgain_mobile") ?? i, t.SetText(r));
                t.SetAlpha(1), t.SetUIActive(!0), e.SetUIActive(!0), n.SetUIActive(3 === Info_1.Info
                        .InputControllerMainType), ControllerHolder_1.ControllerHolder
                    .InputDistributeController.UnBindAction(InputMappingsDefine_1.actionMappings.玩法放弃, this
                        .bMe), ControllerHolder_1.ControllerHolder.InputDistributeController.BindAction(
                        InputMappingsDefine_1.actionMappings.玩法放弃, this.bMe)
            }
        }, this.tZC = () => {
            if (!this.pct) {
                var e = ModelManager_1.ModelManager.InstanceDungeonModel.GetInstanceDungeonInfo();
                if (e) {
                    const t = e.Tree;
                    e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(114);
                    e.SetCloseFunction(() => {
                        t.ContainTag(6) && EventSystem_1.EventSystem.EmitWithTarget(t
                            .GetBlackBoard(), EventDefine_1.EEventName
                            .GeneralLogicTreeRollbackWaitingUpdate)
                    }), e.FunctionMap.set(1, void 0), e.FunctionMap.set(2, () => {
                        t.ContainTag(6) || (this.pct = !0, ControllerHolder_1.ControllerHolder
                            .GeneralLogicTreeController.RequestGiveUp(t.TreeIncId, () => {
                                this.pct = !1
                            }))
                    }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(e)
                }
            }
        }, this.bMe = (e, t) => {
            1 === t && this.tZC()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIButtonComponent],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UINiagara],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UISprite],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.tZC]
        ]
    }
    async OnBeforeStartAsync() {
        this.GetItem(4)
            ?.SetUIActive(!1), this.SetSpriteByPath(ConfigManager_1.ConfigManager.QuestNewConfig
                .GetQuestTypeMark(9), this.GetSprite(0), !1), this.iZC(), await this.Nfi(), this.rZC()
    }
    OnAfterShow() {
        Info_1.Info.IsInTouch() || EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange,
            this.rZC)
    }
    OnBeforeHide() {
        EventSystem_1.EventSystem.Has(EventDefine_1.EEventName.InputControllerChange, this.rZC) && EventSystem_1
            .EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange, this.rZC)
    }
    OnBeforeDestroy() {
        ControllerHolder_1.ControllerHolder.InputDistributeController.UnBindAction(InputMappingsDefine_1
            .actionMappings.玩法放弃, this.bMe)
    }
    OnTick(e) {
        this.eZC?.OnTick(e)
    }
    iZC() {
        var e = ModelManager_1.ModelManager.SlidingBlocksModel.GameData.ServerData;
        this.GetText(8)
            ?.ShowTextNew(e.MainTitleTextKey ?? "")
    }
    async Nfi() {
        this.eZC = new ParentStepItem_1.ParentStepItem, await this.eZC.CreateThenShowByActorAsync(this.GetItem(
                1)
            .GetOwner())
    }
    Nct(n, i) {
        var e = InputSettingsManager_1.InputSettingsManager.GetCombinationActionBindingByActionName(n);
        if (e) {
            var r = new Map;
            if (e.GetCurrentPlatformKeyNameMap(r), r) {
                let e = n,
                    t = n;
                for (var [s, o] of r) {
                    s = InputSettings_1.InputSettings.GetKey(s), o = InputSettings_1.InputSettings.GetKey(o);
                    s && (e = s.GetKeyIconPath()), o && (t = o.GetKeyIconPath());
                    break
                }
                return `<texture=${e}/>+<texture=${t}/>` + i
            }
        }
    }
}
exports.MissionItem = MissionItem;
//# sourceMappingURL=MissionItem.js.map
