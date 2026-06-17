"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.RoguelikeDungeonViewModel = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
ActivityRogueController_1 = require("../../Activity/ActivityContent/RougeActivity/ActivityRogueController");
RoguelikeInstanceBtnPanel_1 = require("../../Roguelike/View/RoguelikeInstanceBtnPanel");
InstanceDungeonData_1 = require("../Define/InstanceDungeonData");
InstanceDungeonViewModelBase_1 = require("./InstanceDungeonViewModelBase");
class RoguelikeDungeonViewModel extends InstanceDungeonViewModelBase_1.InstanceDungeonViewModelBase
{

    constructor()
    {

        super(...arguments);
        this.Eli = void 0
    }
    async OnBeforeStartAsync()
    {

        await this.h3C()
    }
    async h3C()
    {

        this.Eli || (this.Eli = new RoguelikeInstanceBtnPanel_1.RoguelikeInstanceBtnPanel, await this.Eli.CreateByResourceIdAsync("UiItem_InstanceDungeon_RoguelikePanel"; this.View.GetRewardPanelItem()); this.Eli.BindRedDot(); this.View.AddChild(this.Eli))
    }
    GetDiyInstanceDetectionDynamicData(e, n)
    {

        let t = 0;
        var a = [];
        o = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()?.SeasonData;
        if (o)
        {

            var i = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(o.UHn);
            if (i)
            {

                let e = !1;
                for (var [r, s] of i.InstanceDungeonList)
                {

                    var g = new InstanceDungeonData_1.InstanceDetectionDynamicData;
                    g.InstanceGirdId = r;
                    g.IsSelect = !1;
                    g.IsShow = !0;
                    g.ExtraType = 1;
                    g.ExtraText = i.InstanceDungeonTypeName.get(r) ?? "", a.push(g), e || t++;
                    for (const u of s.ArrayInt)
                    {

                        var l = new InstanceDungeonData_1.InstanceDetectionDynamicData;
                        l.InstanceGirdId = u;
                        l.IsSelect = u === n;
                        l.IsShow = !0, a.push(l), (e = l.IsSelect ? !0 : e) || t++
                    }
                }
            }
        }
        return [a, t]
    }
    OnBeforeDestroy()
    {

        this.Eli?.UnBindRedDot()
    }
    OnGetDefaultSelectData()
    {

        var t = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()?.SeasonData;
        if (t)
        {

            var t = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(t.UHn);
            if (t)
            {

                let e = 0;
                n = !0;
                for (var [, a] of t.InstanceDungeonList)
                {

                    for (const o of a.ArrayInt)
                        if (!ModelManager_1.ModelManager.ExchangeRewardModel.IsFinishInstance(o))
                        {

                            n = !1;
                            break
                        } e = a.ArrayInt[a.ArrayInt.length - 1]
                }
                if (n) return t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e),
                {

                    InstanceId: e,
                    SeriesId: t.Title
                }
            }
        }
    }
}
exports.RoguelikeDungeonViewModel = RoguelikeDungeonViewModel;
//# sourceMappingURL=RoguelikeDungeonViewModel.js.map
