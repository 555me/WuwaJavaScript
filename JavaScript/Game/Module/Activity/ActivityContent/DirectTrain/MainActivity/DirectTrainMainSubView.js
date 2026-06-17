"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.DirectTrainMainSubView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../../Core/Common/Log"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    ActivitySubViewBase_1 = require("../../../View/SubView/ActivitySubViewBase"),
    DirectTrainSubActivityItem_1 = require("./DirectTrainSubActivityItem");
class DirectTrainMainSubView extends ActivitySubViewBase_1.ActivitySubViewBase {
    constructor() {
        super(...arguments), this.s4e = void 0, this.lu0 = () => new DirectTrainSubActivityItem_1
            .DirectTrainSubActivityItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIHorizontalLayout],
            [1, UE.UIItem]
        ]
    }
    OnStart() {
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95,
            "[DirectTrainMain] SubView OnStart");
        var e = this.GetHorizontalLayout(0);
        e && (this.s4e = new GenericLayout_1.GenericLayout(e, this.lu0), Log_1.Log.CheckDebug()) && Log_1.Log
            .Debug("ActivityDirectTrain", 95, "[DirectTrainMain] SubView Layout创建成功")
    }
    async OnBeforeShowSelfAsync() {
        var e, i = ModelManager_1.ModelManager.DirectTrainModel;
        i && this.ActivityBaseData && (e = i.GetAllSubActivityCaches(), i.MarkSubActivityListAsRead(e.keys()),
            EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.RefreshCommonActivityRedDot, this
                .ActivityBaseData.Id))
    }
    OnRefreshView() {
        var e;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95,
            "[DirectTrainMain] SubView OnRefreshView"), this.s4e && (e = ModelManager_1.ModelManager
            .DirectTrainModel) && (e = e.BuildSubActivityViewModels(this.ActivityBaseData?.Id), Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("ActivityDirectTrain", 95, "[DirectTrainMain] SubView 刷新列表", [
                "子活动VM数量", e.length
            ]), this.s4e.RefreshByData(e))
    }
}
exports.DirectTrainMainSubView = DirectTrainMainSubView;
//# sourceMappingURL=DirectTrainMainSubView.js.map
