"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.KurotatoLimitedTimeRewardItemData = exports.KurotatoNormalRewardItemData = exports.KurotatoRewardItemData = void 0;
const ConfigManager_1 = require("../../../Manager/ConfigManager");
class KurotatoRewardItemData
{
    constructor(t, e, r, a)
    {
        this.Id = 0;
        this.Current = 0;
        this.Target = 0;
        this.Status = 0;
        this.Config = void 0;
        this.Id = t;
        this.Current = e;
        this.Target = r;
        this.Status = a
    }
    Refresh(t)
    {
        this.Current = t.lMs;
        this.Target = t.j6n;
        this.Status = Number(t.H6n)
    }
    GetTitle()
    {
        return this.Config.Desc
    }
    GetDropId()
    {
        return this.Config.DropId
    }
}
class KurotatoNormalRewardItemData extends(exports.KurotatoRewardItemData = KurotatoRewardItemData)
{
    constructor(t, e, r, a)
    {
        super(t, e, r, a);
        this.Config = ConfigManager_1.ConfigManager.KurotatoConfig.GetNormalRewardConfigById(t)
    }
}
exports.KurotatoNormalRewardItemData = KurotatoNormalRewardItemData;
class KurotatoLimitedTimeRewardItemData extends KurotatoRewardItemData
{
    constructor(t, e, r, a)
    {
        super(t, e, r, a);
        this.Config = ConfigManager_1.ConfigManager.KurotatoConfig.GetLimitRewardConfigById(t)
    }
    GetTabId()
    {
        return this.Config.TabId
    }
}
exports.KurotatoLimitedTimeRewardItemData = KurotatoLimitedTimeRewardItemData;
//# sourceMappingURL=KurotatoRewardData.js.map
