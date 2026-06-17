"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DailyActivityTaskItem = exports.DailyActiveTaskData = void 0;
const UE = require("ue"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    SkipTaskManager_1 = require("../../SkipInterface/SkipTaskManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer");
class DailyActiveTaskData {
    constructor() {
        this.RewardItemList = [], this.TaskId = 0, this.TaskState = 2, this.CurrentProgress = 0, this
            .TargetProgress = 0, this.Sort = 0, this.IsFunctionUnlock = !1
    }
}
exports.DailyActiveTaskData = DailyActiveTaskData;
class DailyActivityTaskItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.BOe = 0, this.Qkt = !1, this.Xkt = 0, this.Uou = 0, this.O8u = void 0, this
            .SPe = void 0, this.$kt = () => {
                this.BOe && this.O8u?.()
            }, this.Ykt = () => {
                this.BOe && (this.Qkt ? SkipTaskManager_1.SkipTaskManager.RunByConfigId(this.Uou) :
                    ControllerHolder_1.ControllerHolder.GenericPromptController.ShowPromptByCode(
                        "FunctionDisable"))
            }, this.jbe = () => {
                this.BOe && this.Xkt && ControllerHolder_1.ControllerHolder.ItemController.OpenItemTipsByItemId(
                    this.Xkt)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIItem],
            [8, UE.UIText],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [4, this.jbe],
            [5, this.Ykt],
            [6, this.$kt]
        ]
    }
    OnStart() {
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    OnBeforeDestroy() {}
    Refresh(i, t, e) {
        this.BOe = i.TaskId, this.Qkt = i.IsFunctionUnlock, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
            "DailyTask_ProgressText", i.CurrentProgress.toString(), i.TargetProgress.toString());
        var s = ConfigManager_1.ConfigManager.DailyActivityConfig.GetActivityTaskConfigById(this.BOe),
            r = s.TaskName,
            a = [],
            h = (2 !== s.UpdateType || (h = ModelManager_1.ModelManager.DailyActivityModel.AreaId) <= 0 || (h =
                    ConfigManager_1.ConfigManager.AreaConfig.GetAreaInfo(h)) && (h = MultiTextLang_1
                    .configMultiTextLang.GetLocalTextNew(h.Title)) && a.push(h), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(0), r, ...a), this.Uou = s.AccessId, i.RewardItemList[0]);
        switch (this.Xkt = h[0].ItemId, this.GetText(8)
            .SetText("+" + h[1].toString()), i.TaskState) {
            case 2:
                var o = 0 !== this.Uou;
                this.GetText(2)
                    .SetUIActive(!o), this.GetButton(5)
                    .RootUIComp.SetUIActive(o), this.GetButton(6)
                    .RootUIComp.SetUIActive(!1), this.GetItem(3)
                    .SetUIActive(!1), this.GetItem(7)
                    .SetUIActive(!1);
                break;
            case 1:
                this.GetText(2)
                    .SetUIActive(!1), this.GetButton(5)
                    .RootUIComp.SetUIActive(!1), this.GetButton(6)
                    .RootUIComp.SetUIActive(!0), this.GetItem(3)
                    .SetUIActive(!1), this.GetItem(7)
                    .SetUIActive(!1);
                break;
            case 3:
                this.GetText(2)
                    .SetUIActive(!1), this.GetButton(5)
                    .RootUIComp.SetUIActive(!1), this.GetButton(6)
                    .RootUIComp.SetUIActive(!1), this.GetItem(3)
                    .SetUIActive(!0), this.GetItem(7)
                    .SetUIActive(!0)
        }
        r = 3 === i.TaskState;
        this.GetItem(9)
            .SetUIActive(!r), this.GetItem(10)
            .SetUIActive(r), this.GetItem(11)
            .SetAlpha(r ? .5 : 1)
    }
    SetClickReceiveCb(i) {
        this.O8u = i
    }
    async PlayRewardAnimAsync() {
        await this.SPe.PlaySequenceAsync("Get", new CustomPromise_1.CustomPromise)
    }
}
exports.DailyActivityTaskItem = DailyActivityTaskItem;
//# sourceMappingURL=DailyActivityTaskItem.js.map
