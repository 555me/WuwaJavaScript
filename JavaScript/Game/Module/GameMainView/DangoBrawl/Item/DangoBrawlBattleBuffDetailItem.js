"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleBuffDetailItem = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder");
DangoBrawlDefine_1 = require("../../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer");
GridProxyAbstract_1 = require("../../../Util/Grid/GridProxyAbstract");
LguiUtil_1 = require("../../../Util/LguiUtil");
class DangoBrawlBattleBuffDetailItem extends GridProxyAbstract_1.GridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.SPe = void 0
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UITexture], [1, UE.UIText], [2, UE.UIText], [3, UE.UIText]]
    }
    OnStart()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.RegisterTermHyperlink(this.GetText(3));
        this.SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetRootItem())
    }
    OnBeforeDestroy()
    {
        ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController.UnRegisterTermHyperlink(this.GetText(3))
    }
    Refresh(e, t, r)
    {
        var i, n, o;
        l = e.BaseData;
        a = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetBuffConfigById(l.ConfigId);
        void 0 !== a && (this.SetTextureByPath(a.Icon; this.GetTexture(0)); i = this.GetText(1); o = (n = 1 === a.BuffType) ? DangoBrawlDefine_1.DangoBrawlConst.BuffDetailFloorColor : DangoBrawlDefine_1.DangoBrawlConst.DeBuffDetailFloorColor; n = n ? DangoBrawlDefine_1.DangoBrawlConst.BuffDetailFloorOutlineColor : DangoBrawlDefine_1.DangoBrawlConst.DeBuffDetailFloorOutlineColor; i.SetColor(UE.Color.FromHex(o)); i.SetFontOutlineColor(UE.Color.FromHex(n)); i.SetText(l.FloorValue.toString()), (o = this.GetText(2)).SetColor(UE.Color.FromHex(a.NameColor)), LguiUtil_1.LguiUtil.SetLocalTextNew(o, a.Name), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), a.Desc); this.PlayTween(e.IsSelected))
    }
    PlayTween(e)
    {
        this.SPe?.PlayOrReplaySequenceByName(e ? "SelectIn" : "SelectOut")
    }
    GetKey(e, t)
    {
        return e.BaseData.ConfigId
    }
}
exports.DangoBrawlBattleBuffDetailItem = DangoBrawlBattleBuffDetailItem;
//# sourceMappingURL=DangoBrawlBattleBuffDetailItem.js.map
