"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.FloroRanchDayStartAction = void 0;
const ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    FloroRanchDebugLogUtil_1 = require("../../FloroRanchDebugLogUtil"),
    FloroRanchAsyncActionBase_1 = require("./FloroRanchAsyncActionBase");
class FloroRanchDayStartAction extends FloroRanchAsyncActionBase_1.FloroRanchAsyncActionBase {
    constructor(a) {
        super(), this.m_u = void 0, this.m_u = a
    }
    async OnExecute() {
        var a = [];
        for (const o of ModelManager_1.ModelManager.FloroRanchGamePlayModel.GetShowCardEntityList()) a.push(o
            .GetUiItemComponent()
            ?.PlayHideAnim());
        if (await Promise.all(a), await this.WaitIfPause(), !this.IsExit()) {
            ModelManager_1.ModelManager.FloroRanchGamePlayModel.ClearLastDayIncome(), ModelManager_1
                .ModelManager.FloroRanchGamePlayModel.RefreshEntityList(this.m_u.hlu), ModelManager_1
                .ModelManager.FloroRanchGamePlayModel.RefreshRemoveEntityList(this.m_u.nOu), ModelManager_1
                .ModelManager.FloroRanchGamePlayModel.ClearRemoveEntity();
            var e = UiManager_1.UiManager.GetViewByName("FloroRanchGamePlayView");
            e && await e.PlayNewDayAnim(), e = ModelManager_1.ModelManager.FloroRanchGamePlayModel
                .GetShowCardEntityList(), a.length = 0;
            for (const r of e) a.push(r.GetUiItemComponent()
                .PlayShowAnim());
            FloroRanchDebugLogUtil_1.FloroRanchDebugLogUtil.LogDayStart(), await Promise.all(a)
        }
    }
}
exports.FloroRanchDayStartAction = FloroRanchDayStartAction;
//# sourceMappingURL=FloroRanchDayStartActionData.js.map
