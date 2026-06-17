"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BossPilingModel = void 0;
const ModelBase_1 = require("../../../Core/Framework/ModelBase");
ConfigManager_1 = require("../../Manager/ConfigManager");
ControllerHolder_1 = require("../../Manager/ControllerHolder");
ModelManager_1 = require("../../Manager/ModelManager");
UiManager_1 = require("../../Ui/UiManager");
ActivityControllerHolder_1 = require("../Activity/ActivityControllerHolder");
ConfirmBoxDefine_1 = require("../ConfirmBox/ConfirmBoxDefine");
class BossPilingModel extends ModelBase_1.ModelBase
{

    constructor()
    {

        super(...arguments);
        this.ActivityData = void 0;
        this.InstLevelInfo = new Map;
        this.InstKeyBuffList = [];
        this.InstBuffAcquireCount = 0
    }
    GetActivityData()
    {

        return this.ActivityData || (this.ActivityData = ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController.GetActivityData());
        this.ActivityData
    }
    GetBuffList(e, r)
    {

        var o = new Map;
        if (r)
        {

            var i, t;
            n = [];
            a = [];
            for ([i, t] of this.GetActivityData().GetDungeonBuff())
            {

                var l = ConfigManager_1.ConfigManager.BossPilingConfig.GetBuffInfo(i).Quality;
                s = {

                    BuffId: i,
                    Count: t
                };
                (l < 5 ? a : n).push(s)
            }
            0 < n.length && o.set(5, n), 0 < a.length && o.set(4, a)
        }
        else
        {

            r = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(e);
            if (0 < r.RareBuffGroup.length)
            {

                var f = [];
                for (const C of r.RareBuffGroup)
                {

                    var d = {

                        BuffId: C,
                        Count: 1
                    };
                    f.push(d)
                }
                o.set(5, f)
            }
            if (0 < r.BuffGroup.length)
            {

                var M = [];
                for (const g of r.BuffGroup)
                {

                    var u = {

                        BuffId: g,
                        Count: 1
                    };
                    M.push(u)
                }
                o.set(4, M)
            }
        }
        return o
    }
    CheckIsBossPiling()
    {

        return 55 === (ModelManager_1.ModelManager.GameModeModel.InstanceDungeon?.InstSubType ?? -1)
    }
    GetLevelIdAndHalfByInstId(e)
    {

        if (0 === this.InstLevelInfo.size)
            for (const o of this.ActivityData.GetAllLevelInfo())
            {

                var r = ConfigManager_1.ConfigManager.BossPilingConfig.GetLevelInfo(o.Id);
                for (let e = 0; e < r.InstIds.length; e++) this.InstLevelInfo.set(r.InstIds[e], [o.Id;
0 === e])
            }
        return this.InstLevelInfo.get(e)
    }
    CloseActivityView(e)
    {

        var r;
        e.has(ActivityControllerHolder_1.ActivityControllerHolder.BossPilingController.ActivityId) && (e = () =>
        {

            this.CheckIsBossPiling() ? ControllerHolder_1.ControllerHolder.InstanceDungeonEntranceController.LeaveInstanceDungeonRequest() : UiManager_1.UiManager.ResetToBattleView()
        }, (r = new ConfirmBoxDefine_1.ConfirmBoxDataNew(115)).FunctionMap.set(1, e), r.FunctionMap.set(0, e), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(r))
    }
}
exports.BossPilingModel = BossPilingModel;
//# sourceMappingURL=BossPilingModel.js.map
