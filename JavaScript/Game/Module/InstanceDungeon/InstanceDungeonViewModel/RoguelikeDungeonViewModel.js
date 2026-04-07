"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeDungeonViewModel = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ActivityRogueController_1 = require("../../Activity/ActivityContent/RougeActivity/ActivityRogueController"),
    RoguelikeInstanceBtnPanel_1 = require("../../Roguelike/View/RoguelikeInstanceBtnPanel"),
    InstanceDungeonData_1 = require("../Define/InstanceDungeonData"),
    InstanceDungeonViewModelBase_1 = require("./InstanceDungeonViewModelBase");
class RoguelikeDungeonViewModel extends InstanceDungeonViewModelBase_1.InstanceDungeonViewModelBase {
    constructor() {
        super(...arguments), this.Eli = void 0
    }
    async OnBeforeStartAsync() {
        await this.VkC()
    }
    async VkC() {
        this.Eli || (this.Eli = new RoguelikeInstanceBtnPanel_1.RoguelikeInstanceBtnPanel, await this.Eli.CreateByResourceIdAsync("UiItem_InstanceDungeon_RoguelikePanel", this.View.GetRewardPanelItem()), this.Eli.BindRedDot(), this.View.AddChild(this.Eli))
    }
    GetDiyInstanceDetectionDynamicData(e, n) {
        let t = 0;
        var i = [],
            a = ActivityRogueController_1.ActivityRogueController.GetCurrentActivityData()?.SeasonData;
        if (a) {
            var o = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueSeasonConfigById(a.UHn);
            if (o) {
                let e = !1;
                for (var [r, s] of o.InstanceDungeonList) {
                    var u = new InstanceDungeonData_1.InstanceDetectionDynamicData;
                    u.InstanceGirdId = r, u.IsSelect = !1, u.IsShow = !0, u.ExtraType = 1, u.ExtraText = o.InstanceDungeonTypeName.get(r) ?? "", i.push(u), e || t++;
                    for (const g of s.ArrayInt) {
                        var c = new InstanceDungeonData_1.InstanceDetectionDynamicData;
                        c.InstanceGirdId = g, c.IsSelect = g === n, c.IsShow = !0, i.push(c), (e = c.IsSelect ? !0 : e) || t++
                    }
                }
            }
        }
        return [i, t]
    }
    OnBeforeDestroy() {
        this.Eli?.UnBindRedDot()
    }
}
exports.RoguelikeDungeonViewModel = RoguelikeDungeonViewModel;
//# sourceMappingURL=RoguelikeDungeonViewModel.js.map