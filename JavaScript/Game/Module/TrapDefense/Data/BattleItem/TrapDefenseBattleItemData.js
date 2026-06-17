"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseBattleItemData = void 0;
const EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
class TrapDefenseBattleItemData
{

    constructor()
    {

        this.Config = void 0;
        this.InventoryCount = 0;
        this.LimitCount = 1
    }
    static Create(e)
    {

        var t = new TrapDefenseBattleItemData;
        return t.Config = e, t
    }
    get Name()
    {

        return this.Config.Name
    }
    get Desc()
    {

        return this.Config.Desc
    }
    get Icon()
    {

        return this.Config.Icon
    }
    get Type()
    {

        return this.Config.ItemType
    }
    get ExploreToolId()
    {

        return this.Config.ExploreToolId
    }
    get IsUseSkill()
    {

        return 0 <= this.Config.SkillIndex
    }
    get SkillIndex()
    {

        return this.Config.SkillIndex
    }
    UpdateByServerData(e, t)
    {

        this.InventoryCount = e;
        this.LimitCount = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.TrapDefenseInventoryDataUpdate)
    }
}
exports.TrapDefenseBattleItemData = TrapDefenseBattleItemData;
//# sourceMappingURL=TrapDefenseBattleItemData.js.map
