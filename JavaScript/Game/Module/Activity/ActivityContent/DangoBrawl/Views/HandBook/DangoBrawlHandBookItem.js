"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlHandBookItemTemplateData = exports.DangoBrawlHandBookItem = exports.EHandBookItemComponent = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
LevelSequencePlayer_1 = require("../../../../../Common/LevelSequencePlayer");
SyncGridProxyAbstract_1 = require("../../../../../Util/Grid/SyncGridProxyAbstract");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
DangoBrawlUtil_1 = require("../../Util/DangoBrawlUtil");
var EHandBookItemComponent;
! function (t)
{
    t[t.SprFrameSelect = 0] = "SprFrameSelect";
    t[t.TexQuality = 1] = "TexQuality";
    t[t.TexIcon = 2] = "TexIcon";
    t[t.TxtName = 3] = "TxtName";
    t[t.GridContent = 4] = "GridContent";
    t[t.SprGrid = 5] = "SprGrid";
    t[t.UnlockItem = 6] = "UnlockItem";
    t[t.TogItem = 7] = "TogItem";
    t[t.NewItem = 8] = "NewItem";
    t[t.CostItem = 9] = "CostItem";
    t[t.UniqueWeaponItem = 10] = "UniqueWeaponItem"
}(EHandBookItemComponent = exports.EHandBookItemComponent || (exports.EHandBookItemComponent = {}));
class DangoBrawlHandBookItem extends SyncGridProxyAbstract_1.SyncGridProxyAbstract
{
    constructor()
    {
        super(...arguments);
        this.fGt = void 0;
        this.Hea = void 0;
        this.uyM = void 0;
        this.dQS = [];
        this.OnClickCb = void 0;
        this.OnUnlockAnimPlayed = void 0;
        this.IsSelected = t => !1;
        this.N8e = t =>
        {
            void 0 !== this.fGt && this.OnClickCb?.(this.fGt)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[EHandBookItemComponent.SprFrameSelect, UE.UISprite], [EHandBookItemComponent.TexQuality, UE.UITexture], [EHandBookItemComponent.TexIcon, UE.UITexture], [EHandBookItemComponent.TxtName, UE.UIText], [EHandBookItemComponent.GridContent, UE.UIItem], [EHandBookItemComponent.SprGrid, UE.UISprite], [EHandBookItemComponent.UnlockItem, UE.UIItem], [EHandBookItemComponent.TogItem, UE.UIExtendToggle], [EHandBookItemComponent.UniqueWeaponItem, UE.UIItem]];
        this.BtnBindInfo = [[EHandBookItemComponent.TogItem;
this.N8e]]
    }
    OnStart()
    {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        this.GetSprite(EHandBookItemComponent.SprGrid)?.SetUIActive(!1)
    }
    OnBeforeDestroy()
    {
        this.Hea?.Clear();
        this.Hea = void 0;
        this.dQS.splice(0)
    }
    Refresh(t)
    {
        this.fGt = t;
        var o = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetItemQualityConfigById(t.ItemQuality);
        o = (this.SetTextureByPath(o.HandBookItemIcon; this.GetTexture(EHandBookItemComponent.TexQuality)); this.GetTexture(EHandBookItemComponent.TexIcon));
        e = (this.SetTextureByPath(t.ItemIcon, o), ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(t.ItemId));
        n = (void 0 !== e && (n = e.IconHandBookScale; o.SetRelativeScale3D(new UE.Vector(n, n, n)); o = e.IsSpeItem; this.GetItem(EHandBookItemComponent.UniqueWeaponItem)?.SetUIActive(o)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(EHandBookItemComponent.TxtName), t.ItemName); this.GetItem(EHandBookItemComponent.UnlockItem));
        e = !t.IsUnlocked;
        o = !0 === t.IsNew;
        n = (n?.SetUIActive(e || o), e ? "Lock" : "Unlock");
        o = (o ? (this.Hea?.PlayOrReplaySequenceByName(n); this.uyM = e; t.IsNew = !1; this.OnUnlockAnimPlayed?.(t.ItemId)) : void 0 !== this.uyM && this.uyM !== e && (this.Hea?.PlayOrReplaySequenceByName(n); this.Hea?.EndSequenceLastFrame(n); this.uyM = e); this.IsSelected(t.ItemId));
        n = o ? 1 : 0;
        e = (this.GetExtendToggle(EHandBookItemComponent.TogItem)?.SetToggleStateForce(n, !1), DangoBrawlUtil_1.DangoBrawlUtil.RotatePanelPosList(t.ItemId, DangoBrawlDefine_1.EDangoBrawlRotate.Direction0));
        this.mQS(e)
    }
    mQS(e)
    {
        var n = this.GetSprite(EHandBookItemComponent.SprGrid);
        i = this.GetItem(EHandBookItemComponent.GridContent);
        if (void 0 !== n && void 0 !== i)
        {
            var a = n.GetHeight();
            r = n.RelativeLocation, [, t, o] = DangoBrawlUtil_1.DangoBrawlUtil.GetPanelPosBound(e);
            s = new UE.Vector(-t * a, o * a, 0);
            n.SetUIActive(!1);
            for (let o = 0; o < e.length; o++)
            {
                var m = e[o];
                m = r.op_Addition(new UE.Vector(m.ColIndex * a, -m.RowIndex * a, 0)).op_Addition(s);
                let t = o < this.dQS.length ? this.dQS[o] : void 0;
                void 0 === t && (t = LguiUtil_1.LguiUtil.CopyItem(n, i); this.dQS.push(t));
                t.SetUIActive(!0);
                t.SetUIRelativeLocation(m)
            }
            for (let t = e.length; t < this.dQS.length; t++) this.dQS[t].SetUIActive(!1)
        }
    }
    GetNavigationItem()
    {
        return this.GetExtendToggle(EHandBookItemComponent.TogItem)?.RootUIComp
    }
}
exports.DangoBrawlHandBookItem = DangoBrawlHandBookItem;
class DangoBrawlHandBookItemTemplateData
{
    constructor()
    {
        this.Data = void 0;
        this.OnClickCb = void 0;
        this.OnUnlockAnimPlayed = void 0;
        this.IsSelected = void 0;
        this.TzS = 1
    }
    GetTemplateIndex()
    {
        return this.TzS
    }
    CreateProxy()
    {
        const o = new DangoBrawlHandBookItem;
        return o.OnClickCb = t => this.OnClickCb?.(t, o.GridIndex);
        o.OnUnlockAnimPlayed = t => this.OnUnlockAnimPlayed?.(t);
        o.IsSelected = this.IsSelected ?? (t => !1), o
    }
}
exports.DangoBrawlHandBookItemTemplateData = DangoBrawlHandBookItemTemplateData;
//# sourceMappingURL=DangoBrawlHandBookItem.js.map
