"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.NewSoundDetectTabItemDungeonItem = exports.NewSoundDetectTabItemDungeonData = exports.NewSoundDetectPreOpenTitleItem = exports.NewSoundDetectPreOpenTitleData = exports.NewSoundDetectTabItemTitleItem = exports.NewSoundDetectTabItemTitleData = void 0;
const UE = require("ue");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
SyncGridProxyAbstract_1 = require("../../Util/Grid/SyncGridProxyAbstract");
LguiUtil_1 = require("../../Util/LguiUtil");
NewSoundDetectItem_1 = require("./NewSoundDetectItem");
class NewSoundDetectTabItemTitleData
{
    constructor(t)
    {
        this.Data = t;
        this.GetTemplateIndex = () => 0;
        this.OnClickCallBack = void 0;
        this.CreateProxy = () =>
        {
            var t = new NewSoundDetectTabItemTitleItem;
            return t.OnClickCallBack = this.OnClickCallBack, t
        }
    }
}
exports.NewSoundDetectTabItemTitleData = NewSoundDetectTabItemTitleData;
class NewSoundDetectTabItemTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Cjg = 0;
        this.Lrt = !1;
        this.OnClickCallBack = void 0;
        this.Yai = t =>
        {
            this.OnClickCallBack?.(this.Cjg, !this.Lrt)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle], [1, UE.UIText], [2, UE.UISprite], [3, UE.UIItem], [4, UE.UIItem]];
        this.BtnBindInfo = [[0;
this.Yai]]
    }
    OnStart()
    {}
    Refresh(t)
    {
        this.Cjg = t.Area;
        this.Lrt = t.IsVisible;
        var e = t.IsVisible ? 1 : 0;
        this.GetExtendToggle(0)?.SetToggleState(e, !1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1), t.TabTextId), t.IconPath && this.SetSpriteByPath(t.IconPath; this.GetSprite(2), !1);
        this.GetSprite(2)?.SetUIActive(void 0 !== t.IconPath && !StringUtils_1.StringUtils.IsBlank(t.IconPath));
        this.GetItem(3)?.SetUIActive(void 0 !== t.IconPath && !StringUtils_1.StringUtils.IsBlank(t.IconPath));
        this.GetItem(4)?.SetUIActive(void 0 === t.IconPath || StringUtils_1.StringUtils.IsBlank(t.IconPath))
    }
}
exports.NewSoundDetectTabItemTitleItem = NewSoundDetectTabItemTitleItem;
class NewSoundDetectPreOpenTitleData
{
    constructor(t)
    {
        this.Data = t;
        this.GetTemplateIndex = () => 2;
        this.OnClickCallBack = void 0;
        this.CreateProxy = () =>
        {
            var t = new NewSoundDetectPreOpenTitleItem;
            return t.OnClickCallBack = this.OnClickCallBack, t
        }
    }
}
exports.NewSoundDetectPreOpenTitleData = NewSoundDetectPreOpenTitleData;
class NewSoundDetectPreOpenTitleItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.Cjg = 0;
        this.Lrt = !1;
        this.OnClickCallBack = void 0;
        this.Yai = t =>
        {
            this.OnClickCallBack?.(this.Cjg, !this.Lrt)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIExtendToggle]];
        this.BtnBindInfo = [[0;
this.Yai]]
    }
    OnStart()
    {}
    Refresh(t)
    {
        this.Cjg = t.Area;
        this.Lrt = t.IsVisible;
        t = t.IsVisible ? 1 : 0;
        this.GetExtendToggle(0)?.SetToggleState(t, !1)
    }
}
exports.NewSoundDetectPreOpenTitleItem = NewSoundDetectPreOpenTitleItem;
class NewSoundDetectTabItemDungeonData
{
    constructor(t)
    {
        this.Data = t;
        this.GetTemplateIndex = () => 1;
        this.CreateProxy = () =>
        {
            return new NewSoundDetectTabItemDungeonItem
        }
    }
}
exports.NewSoundDetectTabItemDungeonData = NewSoundDetectTabItemDungeonData;
class NewSoundDetectTabItemDungeonItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.pjg = void 0
    }
    OnStart()
    {
        this.pjg = new NewSoundDetectItem_1.NewSoundDetectItem;
        this.pjg.CreateThenShowByActor(this.RootItem.GetOwner());
        this.pjg.SyncStart()
    }
    Refresh(t)
    {
        t.Dungeon && this.pjg?.Refresh(t.Dungeon, !1, 0)
    }
}
exports.NewSoundDetectTabItemDungeonItem = NewSoundDetectTabItemDungeonItem;
//# sourceMappingURL=NewSoundDetectTabItem.js.map
