"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyChallengeItem = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ConditionGroupById_1 = require("../../../../Core/Define/ConfigQuery/ConditionGroupById"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ActivityFunctionalTypeA_1 = require(
        "../../Activity/ActivityContent/UniversalComponents/Functional/ActivityFunctionalTypeA"),
    ConditionGroupData_1 = require("../../Activity/ConditionGroupData"),
    HelpController_1 = require("../../Help/HelpController"),
    LogReportController_1 = require("../../LogReport/LogReportController"),
    LogReportDefine_1 = require("../../LogReport/LogReportDefine"),
    SkipTaskManager_1 = require("../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    WeeklyChallengeTagItem_1 = require("./WeeklyChallengeTagItem");
class WeeklyChallengeItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.OMt = void 0, this.zA_ = void 0, this.wVl = void 0, this.Ybc = !1, this.ySc =
            () => new WeeklyChallengeTagItem_1.WeeklyChallengeTagItem, this.Ieu = () => {
                if (void 0 !== this.OMt) {
                    var i = this.OMt.UnlockCondition,
                        t = ConfigManager_1.ConfigManager.ConditionConfig.GetConditionConfig(i);
                    let e = -1;
                    t.AccessId && (o = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(t.AccessId), e =
                        o.SkipName);
                    var o = {
                            ConditionId: i,
                            ConditionTextId: t.Description,
                            IsFinished: ControllerHolder_1.ControllerHolder.LevelGeneralController
                                .CheckCondition(i.toString(), void 0, !1),
                            AccessId: t.AccessId,
                            AccessType: e
                        },
                        t = [],
                        o = (t.push(o), new ConditionGroupData_1.ConditionGroupData(i, t));
                    UiManager_1.UiManager.OpenView("CommonConditionView", o)
                }
            }, this.mji = () => {
                void 0 !== this.OMt && HelpController_1.HelpController.OpenHelpById(this.OMt.HelpId)
            }, this.qWp = () => {
                var e;
                ControllerHolder_1.ControllerHolder.GameModeController.IsInInstance() ? ControllerHolder_1
                    .ControllerHolder.GenericPromptController.ShowPromptByCode("DungeonDetection") : void 0 !==
                    this.OMt && ((e = new LogReportDefine_1.WeeklyChallengeGoToClickLogData)
                        .i_activity_id = this.OMt.Id, e.i_activity_type = this.OMt.ActivityType, e.i_unlock =
                        this.Ybc ? 1 : 0, LogReportController_1.LogReportController.LogReport(e),
                        SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.OMt.AccessPathId))
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIButtonComponent],
            [4, UE.UIHorizontalLayout],
            [5, UE.UIItem],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIItem],
            [9, UE.UIText],
            [10, UE.UIItem],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UISprite]
        ], this.BtnBindInfo = [
            [0, this.qWp],
            [3, this.mji]
        ]
    }
    async OnBeforeStartAsync() {
        this.wVl = new ActivityFunctionalTypeA_1.FunctionalPanelConditionLock, await this.wVl
            .CreateThenShowByActorAsync(this.GetItem(11)
                .GetOwner()), this.wVl.ButtonCallBack = () => {
                this.Ieu()
            }
    }
    OnStart() {
        this.zA_ = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(4), this.ySc)
    }
    Refresh(e, i, t) {
        var o, r, n, a = e.ConfigId;
        0 === a ? (this.GetItem(13)
            .SetUIActive(!0), this.GetItem(12)
            .SetUIActive(!1)) : (o = ConfigManager_1.ConfigManager.WeeklyChallengeConfig.GetPlayConfigById(
            a)) ? (this.OMt = o, this.Ybc = e.IsUnlocked, this.GetText(2)
            .ShowTextNew(o.Name), this.GetText(6)
            .SetText(o.Score.toString()), this.GetText(7)
            .ShowTextNew(o.Time), this.SetTextureByPath(o.BgPic, this.GetTexture(1)), (n = o.Tag) && 0 < n
            .length && this.zA_.RefreshByData(n), this.GetItem(10)
            .SetUIActive(!e.IsUnlocked), e.IsUnlocked || (n = o.UnlockCondition, (r = ConditionGroupById_1
                    .configConditionGroupById.GetConfig(n)) ? this.wVl?.SetTextByTextId(r.HintText) : Log_1
                .Log.CheckError() && Log_1.Log.Error("WeeklyChallenge", 78,
                    "WeeklyChallengeItem ConditionInfo not found", ["ConditionId", n])), this.wVl
            ?.SetUiActive(!e.IsUnlocked), r = ModelManager_1.ModelManager.WeeklyChallengeModel
            .GetWeeklyPlayData(a)
            ?.HasRecord ?? !1, this.GetItem(14)
            .SetUIActive(r), n = UE.Color.FromHex(o.ItemColor), this.GetSprite(15)
            .SetColor(n), this.GetItem(12)
            .SetUIActive(!0), this.GetItem(13)
            .SetUIActive(!1)) : Log_1.Log.CheckError() && Log_1.Log.Error("WeeklyChallenge", 78,
            "WeeklyChallengeItem Config not found", ["ConfigId", e.ConfigId])
    }
}
exports.WeeklyChallengeItem = WeeklyChallengeItem;
//# sourceMappingURL=WeeklyChallengeItem.js.map
