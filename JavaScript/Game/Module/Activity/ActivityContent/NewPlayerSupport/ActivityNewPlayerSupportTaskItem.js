"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.ActivityNewPlayerSupportTaskItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    FunctionController_1 = require("../../../Functional/FunctionController"),
    RoleUtils_1 = require("../../../RoleUi/RoleUtils"),
    GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    ActivityControllerHolder_1 = require("../../ActivityControllerHolder"),
    ActivityNewPlayerSupportDefine_1 = require("./ActivityNewPlayerSupportDefine");
class ActivityNewPlayerSupportTaskItem extends GridProxyAbstract_1.GridProxyAbstract {
    constructor() {
        super(...arguments), this.Pe = void 0, this.H3e = void 0, this.T2o = () => {
            var t;
            ModelManager_1.ModelManager.FunctionModel.IsOpen(10023) ? FunctionController_1
                .FunctionController.OpenFunctionRelateView(10023) : (t = ActivityControllerHolder_1
                    .ActivityControllerHolder.ActivityNewPlayerSupportController.ActivityData
                    ?.GetFirstUnFinishMainQuestId(), UiManager_1.UiManager.OpenView("QuestView", t))
        }, this.eOf = () => {
            var t = this.Pe.TaskData;
            t.CanReceiveReward() && ActivityControllerHolder_1.ActivityControllerHolder
                .ActivityNewPlayerSupportController?.RequestRewardTask(t.Id, !0)
        }, this.sa_ = () => {
            var t = this.Pe.TaskData.TaskConfig.TrialRoleGroupId;
            ActivityControllerHolder_1.ActivityControllerHolder.ActivityNewPlayerSupportController
                .OpenTrialRoleView(t)
        }, this.I_1 = () => {
            return new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UITexture],
            [5, UE.UISprite],
            [6, UE.UIVerticalLayout],
            [7, UE.UIItem],
            [8, UE.UIButtonComponent],
            [9, UE.UIButtonComponent],
            [10, UE.UIItem],
            [11, UE.UIButtonComponent],
            [12, UE.UIItem],
            [13, UE.UIItem],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem]
        ], this.BtnBindInfo = [
            [9, this.T2o],
            [8, this.eOf],
            [11, this.sa_]
        ]
    }
    OnStart() {
        this.H3e = new GenericLayout_1.GenericLayout(this.GetVerticalLayout(6), this.I_1)
    }
    Refresh(t, e, i) {
        this.Pe = t, this.j6a(), this.tOf()
    }
    j6a() {
        var t = this.Pe.TaskData;
        const e = t.IsTaskReceived();
        var i = t.CanReceiveReward(),
            i = (this.GetButton(9)
                .RootUIComp.SetUIActive(t.IsTaskRunning()), this.GetButton(8)
                .RootUIComp.SetUIActive(t.CanReceiveReward()), this.GetItem(10)
                .SetUIActive(e), this.GetItem(2)
                .SetUIActive(i), this.GetItem(1)
                .SetUIActive(!i), t.GetRewardList());
        this.H3e?.RefreshByData(i, () => {
            for (const t of this.H3e.GetLayoutItemList()) t.SetReceivedVisible(e)
        })
    }
    tOf() {
        var t = this.Pe.TaskData,
            e = t.IsTaskReceived(),
            i = t.CanReceiveReward(),
            r = t.GetTaskTarget(),
            o = this.GetText(3),
            r = (o.SetText(r.toString()), i ? ActivityNewPlayerSupportDefine_1.finishTaskTextColor :
                ActivityNewPlayerSupportDefine_1.normalTaskTextColor),
            o = (o.SetColor(r), this.Pe.ShowDecoration),
            r = (this.GetItem(12)
                .SetUIActive(!e), this.GetItem(13)
                .SetUIActive(e), this.GetItem(14)
                .SetUIActive(!e && o), this.GetItem(15)
                .SetUIActive(e && o), this.GetItem(16)
                .SetUIActive(!i), this.GetItem(17)
                .SetUIActive(i), t.TaskConfig),
            e = r.TrialRoleGroupId,
            o = ConfigManager_1.ConfigManager.TrialRoleConfig.GetTrialRoleConfigsByGroupId(e);
        o && (i = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(o[0].ParentId)) && (this.SetRoleIcon(i
                .RoleHeadIconCircle, this.GetTexture(4), i.Id), t = ConfigManager_1.ConfigManager
            .UiResourceConfig.GetResourcePath(RoleUtils_1.RoleUtils.GetTrialRoleLabelIconByType(2)), this
            .SetSpriteByPath(t, this.GetSprite(5), !1))
    }
    GetReceiveBtn() {
        return this.GetButton(8)
            ?.RootUIComp
    }
}
exports.ActivityNewPlayerSupportTaskItem = ActivityNewPlayerSupportTaskItem;
//# sourceMappingURL=ActivityNewPlayerSupportTaskItem.js.map
