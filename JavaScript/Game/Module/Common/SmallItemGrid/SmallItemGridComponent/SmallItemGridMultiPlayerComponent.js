"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SmallItemGridMultiPlayerComponent = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
LguiUtil_1 = require("../../../Util/LguiUtil");
SmallItemGridComponent_1 = require("./SmallItemGridComponent");
normalResIdBySlot = {
    [1]: "SP_MapFollowing1",
    2: "SP_MapFollowing2",
    3: "SP_MapFollowing3"
};
selfResIdBySlot = {
    [1]: "SP_Online1PIcon_Self",
    2: "SP_Online2PIcon_Self",
    3: "SP_Online3PIcon"
};
class SmallItemGridMultiPlayerComponent extends SmallItemGridComponent_1.SmallItemGridComponent
{
    constructor()
    {
        super(...arguments);
        this.aQv = []
    }
    GetResourceId()
    {
        return "UiItem_PlayerIcon"
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UISprite]]
    }
    OnRefresh(e)
    {
        var t = e.Players;
        if (t && 0 !== t.length)
        {
            this.hQv(t.length);
            for (let e = 0; e < this.aQv.length; e++)
            {
                var i;
                o = this.aQv[e];
                e < t.length ? (i = ((i = t[e]).IsSelf ? selfResIdBySlot : normalResIdBySlot)[i.Seat]; i = ConfigManager_1.ConfigManager.UiResourceConfig?.GetResourcePath(i) ?? ""; this.SetSpriteByPath(i, o, !1); o.SetUIActive(!0)) : o.SetUIActive(!1)
            }
            this.SetActive(!0)
        }
        else this.SetActive(!1)
    }
    hQv(e)
    {
        0 === this.aQv.length && this.aQv.push(this.GetSprite(0));
        for (var t = this.aQv[0]; i = this.GetRootItem(); this.aQv.length < e;)
        {
            var o = LguiUtil_1.LguiUtil.CopyItem(t, i);
            this.aQv.push(o)
        }
    }
}
exports.SmallItemGridMultiPlayerComponent = SmallItemGridMultiPlayerComponent;
//# sourceMappingURL=SmallItemGridMultiPlayerComponent.js.map
