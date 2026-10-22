"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ItemConfig = void 0;
const ModelUtil_1 = require("../../../Core/Utils/ModelUtil");
ConfigManager_1 = require("../../Manager/ConfigManager");
class ItemConfig
{
    constructor()
    {
        this.Id = 0;
        this.ItemDataType = 0;
        this.ItemType = void 0;
        this.MainTypeId = 1;
        this.Name = "";
        this.TypeDescription = void 0;
        this.AttributesDescription = "";
        this.AttributesDescriptionArgs = [];
        this.ObtainedShowDescription = "";
        this.BgDescription = void 0;
        this.ShowInBag = !1;
        this.Icon = "";
        this.IconBig = void 0;
        this.IconMiddle = void 0;
        this.IconSmall = void 0;
        this.Mesh = void 0;
        this.QualityId = 0;
        this.ItemAccess = [];
        this.SortIndex = 0;
        this.RedDotDisableRule = 0;
        this.Parameters = new Map;
        this.ExpiredConvertItemMap = new Map;
        this.ItemBuffType = 0;
        this.ShowTypes = [];
        this.PreviewType = -1;
        this.ShowPreview = !1
    }
    Refresh(i, s, t)
    {
        switch (this.Id = t; this.Icon = i.Icon; this.QualityId = i.QualityId; this.AttributesDescription = i.AttributesDescription, s)
        {
            case 0:
            case 5:
                this.Cmi(i);
                break;
            case 3:
            case 4:
                this.gmi(i);
                break;
            case 2:
                this.fmi(i);
                break;
            case 1:
                this.pmi(i);
                break;
            case 6:
                this.vmi(i);
                break;
            case 7:
                this.Mmi(i);
                break;
            case 8:
                this.Emi(i);
                break;
            case 9:
                this.te1(i);
                break;
            case 11:
                this.eMl(i);
                break;
            case 10:
                this.Ktl(i);
                break;
            case 14:
                this.Ukc(i);
                break;
            case 12:
                this.u3l(i);
                break;
            case 13:
                this.USc(i);
                break;
            case 15:
                this._mu(i);
                break;
            case 16:
                this.umu(i);
                break;
            case 17:
                this.wQd(i);
                break;
            case 19:
                this.LQd(i);
                break;
            case 18:
                this.IBd(i);
                break;
            case 20:
                this.N6m(i);
                break;
            case 27:
                this.q9g(i);
                break;
            case 21:
                this.y3f(i);
                break;
            case 28:
                this.O9g(i);
                break;
            case 29:
                this.G9g(i);
                break;
            case 22:
                this.XXf(i);
                break;
            case 23:
                this.YXf(i);
                break;
            case 24:
                this.XRM(i);
                break;
            case 25:
                this.YRM(i);
                break;
            case 26:
                this.E1g(i);
                break;
            case 30:
                this._FC(i);
                break;
            case 33:
                this.Vjv(i);
                break;
            case 31:
                this.EUp(i);
                break;
            case 32:
                this.IUp(i);
                break;
            case 34:
                this.Bxv(i)
        }
    }
    Cmi(i)
    {
        this.ItemDataType = 0;
        this.ItemType = i.ItemType;
        this.MainTypeId = i.MainTypeId;
        this.Name = i.Name;
        this.ItemBuffType = i.ItemBuffType;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = i.ObtainedShowDescription;
        var s, t;
        h = i.ShowTypes[0];
        h ? (h = ConfigManager_1.ConfigManager.InventoryConfig.GetItemShowTypeConfig(h)) && (this.TypeDescription = h.Name) : this.TypeDescription = void 0;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.Mesh = i.Mesh;
        this.ItemAccess = i.ItemAccess;
        this.RedDotDisableRule = i.RedDotDisableRule;
        this.Parameters.clear();
        for ([s, t] of i.Parameters) this.Parameters.set(s, t);
        this.SortIndex = i.SortIndex;
        this.ShowTypes = i.ShowTypes;
        this.ExpiredConvertItemMap = i.ConvertItems, 0 < ((ConfigManager_1.ConfigManager.SpecialItemConfig?.GetConfig(this.Id))?.PreviewModelId ?? 0) && (this.PreviewType = 53; this.ShowPreview = !0)
    }
    gmi(i)
    {
        this.ItemDataType = 3;
        this.ItemType = 9;
        this.MainTypeId = 3;
        this.Name = i.MonsterName;
        this.TypeDescription = i.TypeDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.Mesh = i.Mesh;
        this.ItemAccess = i.ItemAccess;
        this.Parameters.clear();
        this.SortIndex = i.SortIndex;
        this.RedDotDisableRule = i.RedDotDisableRule;
        this.ItemBuffType = 0;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = i.ObtainedShowDescription;
        this.IconBig = i.IconBig
    }
    Emi(i)
    {
        this.ItemDataType = 8;
        this.QualityId = i.QualityId;
        this.ItemType = 15;
        this.MainTypeId = 1;
        this.TypeDescription = i.TypeDescription;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.ItemAccess = i.ItemAccess;
        this.Parameters.clear();
        this.SortIndex = i.SortIndex;
        this.RedDotDisableRule = i.RedDotDisableRule;
        this.ItemBuffType = 0;
        this.Name = i.Title;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = i.ObtainedShowDescription
    }
    te1(i)
    {
        this.ItemDataType = 9;
        this.QualityId = i.QualityId;
        this.ItemType = 15;
        this.MainTypeId = 1;
        this.TypeDescription = i.TypeDescription;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.ItemAccess = i.ItemAccess;
        this.Parameters.clear();
        this.SortIndex = i.SortIndex;
        this.RedDotDisableRule = i.RedDotDisableRule;
        this.ItemBuffType = 0;
        this.Name = i.Title;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = i.ObtainedShowDescription
    }
    Vjv(i)
    {
        this.ItemDataType = 33;
        this.QualityId = i.QualityId;
        this.ItemType = 15;
        this.MainTypeId = 1;
        this.TypeDescription = i.TypeDescription;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.ItemAccess = i.ItemAccess;
        this.Parameters.clear();
        this.SortIndex = 0;
        this.RedDotDisableRule = 0;
        this.ItemBuffType = 0;
        this.Name = i.Title;
        this.ShowInBag = !1;
        this.ObtainedShowDescription = i.ObtainedShowDescription
    }
    fmi(i)
    {
        this.ItemDataType = 2;
        this.ItemType = 2;
        this.MainTypeId = 2;
        this.Name = i.WeaponName;
        this.TypeDescription = i.TypeDescription;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.Mesh = i.Mesh;
        this.ItemAccess = i.ItemAccess;
        this.Parameters.clear();
        this.SortIndex = i.SortIndex;
        this.RedDotDisableRule = i.RedDotDisableRule;
        this.ItemBuffType = 0;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = i.ObtainedShowDescription;
        this.IconBig = i.IconBig
    }
    Ukc(i)
    {
        this.ItemDataType = 14;
        this.QualityId = i.QualityId;
        this.ItemType = 24;
        this.MainTypeId = 1;
        this.Name = i.Name;
        this.TypeDescription = i.TypeDescription;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.Mesh = i.Mesh;
        this.ItemAccess = i.ItemAccess;
        this.Parameters.clear();
        this.SortIndex = i.SortIndex;
        this.RedDotDisableRule = i.RedDotDisableRule;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = i.ObtainedShowDescription
    }
    Ktl(i)
    {
        this.ItemDataType = 10;
        this.ItemType = 18;
        this.MainTypeId = 1;
        this.Name = i.Name;
        this.TypeDescription = i.TypeDescription;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.Mesh = i.Mesh;
        this.ItemAccess = i.ItemAccess;
        this.Parameters.clear();
        this.SortIndex = i.SortIndex;
        this.RedDotDisableRule = i.RedDotDisableRule;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = i.ObtainedShowDescription
    }
    u3l(i)
    {
        this.ItemDataType = 12;
        this.ItemType = 21;
        this.MainTypeId = 1;
        this.Name = i.Name;
        this.TypeDescription = i.TypeDescription;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.ItemAccess = i.ItemAccess;
        this.Parameters.clear();
        this.SortIndex = i.SortIndex;
        this.RedDotDisableRule = i.RedDotDisableRule;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = i.ObtainedShowDescription
    }
    eMl(i)
    {
        this.ItemDataType = 11;
        this.ItemType = 19;
        this.MainTypeId = 1;
        this.Name = i.Name;
        this.TypeDescription = i.TypeDescription;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.ItemAccess = i.ItemAccess;
        this.Parameters.clear();
        this.SortIndex = i.SortIndex;
        this.RedDotDisableRule = i.RedDotDisableRule;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = i.ObtainedShowDescription
    }
    USc(i)
    {
        this.ItemDataType = 13;
        this.ItemType = 60006;
        this.MainTypeId = 1;
        this.Name = i.Name;
        this.TypeDescription = i.TypeDescription;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.ItemAccess = void 0;
        this.Parameters.clear();
        this.SortIndex = 0;
        this.RedDotDisableRule = 0;
        this.ShowInBag = !0;
        this.ObtainedShowDescription = "";
        this.AttributesDescription = i.AttributesDescription;
        i = ConfigManager_1.ConfigManager.DangoAbyssConfig.GetAbyssQualityById(i.QualityId);
        this.Mesh = i?.Mesh ?? ""
    }
    pmi(i)
    {
        var s = ModelUtil_1.ModelUtil.GetModelConfig(i.MeshId);
        this.ItemDataType = 1;
        this.ItemType = void 0;
        this.MainTypeId = 1;
        this.Name = i.Name;
        this.TypeDescription = void 0;
        this.BgDescription = void 0;
        this.IconMiddle = i.RoleHeadIconBig;
        this.IconSmall = i.RoleHeadIcon;
        this.Icon = i.RoleHeadIconLarge;
        this.Mesh = s?.网格体.ToAssetPathName();
        this.ItemAccess = void 0;
        this.Parameters.clear();
        this.SortIndex = 0;
        this.RedDotDisableRule = i.RedDotDisableRule;
        this.ItemBuffType = 0;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = i.ObtainedShowDescription
    }
    vmi(i)
    {
        this.ItemDataType = 6;
        this.ItemType = 14;
        this.MainTypeId = 8;
        this.Name = i.Title;
        this.TypeDescription = i.TypeDescription;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.Mesh = void 0;
        this.ItemAccess = i.ItemAccess;
        this.Parameters.clear();
        this.SortIndex = 0;
        this.RedDotDisableRule = i.RedDotDisableRule;
        this.ItemBuffType = 0;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = i.ObtainedShowDescription
    }
    Mmi(i)
    {
        this.ItemDataType = 7;
        this.ItemType = 9;
        this.MainTypeId = 3;
        this.Name = i.Name;
        var s = i.ShowTypes[0];
        s ? (s = ConfigManager_1.ConfigManager.InventoryConfig.GetItemShowTypeConfig(s)) && (this.TypeDescription = s.Name) : this.TypeDescription = void 0;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.Mesh = void 0;
        this.ItemAccess = i.PreviewItemAccess;
        this.Parameters.clear();
        this.SortIndex = 0;
        this.RedDotDisableRule = 0;
        this.ItemBuffType = 0;
        this.ShowTypes = i.ShowTypes;
        this.IconBig = i.IconBig
    }
    _mu(i)
    {
        this.ItemDataType = 15;
        this.ItemType = 60009;
        this.MainTypeId = 1;
        this.Name = i.Name;
        this.TypeDescription = i.TypeDescription;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.ItemAccess = void 0;
        this.Parameters.clear();
        this.SortIndex = 0;
        this.RedDotDisableRule = 0;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = "";
        this.AttributesDescription = i.AttributesDescription
    }
    umu(i)
    {
        this.ItemDataType = 16;
        this.ItemType = 60010;
        this.MainTypeId = 1;
        this.Name = i.Name;
        this.TypeDescription = i.TypeDescription;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.ItemAccess = void 0;
        this.Parameters.clear();
        this.SortIndex = 0;
        this.RedDotDisableRule = 0;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = "";
        this.AttributesDescription = i.AttributesDescription
    }
    wQd(i)
    {
        this.ItemDataType = 17;
        this.ItemType = 28;
        this.MainTypeId = 1;
        this.Name = i.Name;
        this.TypeDescription = i.TypeDescription;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.ItemAccess = void 0;
        this.Parameters.clear();
        this.SortIndex = 0;
        this.RedDotDisableRule = 0;
        this.ShowInBag = !0;
        this.ObtainedShowDescription = "";
        this.AttributesDescription = i.AttributesDescription;
        this.Mesh = i.Mesh
    }
    LQd(i)
    {
        this.ItemDataType = 19;
        this.ItemType = 29;
        this.MainTypeId = 1;
        this.Name = i.Name;
        this.AttributesDescriptionArgs = i.AttributesDescriptionArgs;
        this.TypeDescription = i.TypeDescription
    }
    IBd(i)
    {
        this.ItemDataType = 18;
        this.ItemType = 60015;
        this.MainTypeId = 1;
        this.Name = i.Name;
        this.TypeDescription = i.TypeDescription;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.Mesh = void 0;
        this.ItemAccess = i.ItemAccess;
        this.Parameters.clear();
        this.SortIndex = i.SortIndex;
        this.RedDotDisableRule = i.RedDotDisableRule;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = i.ObtainedShowDescription
    }
    N6m(i)
    {
        this.ItemDataType = 20;
        this.ItemType = 60016;
        this.MainTypeId = 1;
        this.Name = i.Name;
        var s = i.ShowTypes[0];
        s ? (s = ConfigManager_1.ConfigManager.InventoryConfig.GetItemShowTypeConfig(s)) && (this.TypeDescription = s.Name) : this.TypeDescription = void 0;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.Mesh = void 0
    }
    q9g(i)
    {
        this.ItemDataType = 27;
        this.ItemType = 32;
        this.MainTypeId = 1;
        this.Name = i.Title;
        this.TypeDescription = i.TypeDescription;
        this.Icon = i.Icon;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.ItemAccess = i.ItemAccess;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = i.ObtainedShowDescription;
        this.Mesh = void 0;
        this.IconBig = i.IconBig
    }
    y3f(i)
    {
        this.ItemDataType = 21;
        this.ItemType = 30;
        this.MainTypeId = 1;
        this.Name = i.Title;
        this.TypeDescription = i.TypeDescription;
        this.Icon = i.Icon;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.ItemAccess = i.ItemAccess;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = i.ObtainedShowDescription;
        this.Mesh = void 0
    }
    O9g(i)
    {
        this.ItemDataType = 28;
        this.ItemType = 31;
        this.MainTypeId = 1;
        this.Name = i.Title;
        this.TypeDescription = i.TypeDescription;
        this.Icon = i.Icon;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.ItemAccess = i.ItemAccess;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = i.ObtainedShowDescription;
        this.Mesh = void 0
    }
    G9g(i)
    {
        this.ItemDataType = 29;
        this.ItemType = 33;
        this.MainTypeId = 1;
        this.Name = i.Name;
        this.TypeDescription = i.TypeDescription;
        this.Icon = i.Icon;
        this.IconBig = i.IconBig;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.ItemAccess = i.ItemAccess;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = i.ObtainedShowDescription;
        this.Mesh = void 0
    }
    XXf(i)
    {
        this.ItemDataType = 22;
        this.ItemType = 60017;
        this.MainTypeId = 1;
        this.PreviewType = 48;
        this.Name = i.Name;
        this.Icon = i.Icon;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.TypeDescription = i.TypeDescription;
        this.AttributesDescription = i.AttributesDescription;
        this.BgDescription = i.BgDescription;
        this.ItemAccess = i.ItemAccess;
        this.Parameters.clear();
        this.SortIndex = 0;
        this.RedDotDisableRule = 0;
        this.ShowInBag = !0;
        this.ObtainedShowDescription = "";
        this.ShowPreview = !0
    }
    YXf(i)
    {
        this.ItemDataType = 23;
        this.ItemType = 60018;
        this.MainTypeId = 1;
        this.PreviewType = 48;
        this.Name = i.Name;
        this.Icon = i.Icon;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.TypeDescription = i.TypeDescription;
        this.AttributesDescription = i.AttributesDescription;
        this.BgDescription = i.BgDescription;
        this.ItemAccess = i.ItemAccess;
        this.Parameters.clear();
        this.SortIndex = 0;
        this.RedDotDisableRule = 0;
        this.ShowInBag = !0;
        this.ObtainedShowDescription = "";
        this.ShowPreview = !0
    }
    XRM(i)
    {
        this.ItemDataType = 24;
        this.ItemType = 60020;
        this.MainTypeId = 1;
        this.PreviewType = 48;
        this.Name = i.Name;
        this.Icon = i.Icon;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.TypeDescription = i.TypeDescription;
        this.AttributesDescription = i.AttributesDescription;
        this.BgDescription = i.BgDescription;
        this.ItemAccess = i.ItemAccess;
        this.Parameters.clear();
        this.SortIndex = 0;
        this.RedDotDisableRule = 0;
        this.ShowInBag = !0;
        this.ObtainedShowDescription = "";
        this.ShowPreview = !0
    }
    YRM(i)
    {
        this.ItemDataType = 25;
        this.ItemType = 60021;
        this.MainTypeId = 1;
        this.PreviewType = 48;
        this.Name = i.Name;
        this.Icon = i.Icon;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.TypeDescription = i.TypeDescription;
        this.AttributesDescription = i.AttributesDescription;
        this.BgDescription = i.BgDescription;
        this.ItemAccess = i.ItemAccess;
        this.Parameters.clear();
        this.SortIndex = 0;
        this.RedDotDisableRule = 0;
        this.ShowInBag = !0;
        this.ObtainedShowDescription = "";
        this.ShowPreview = !0
    }
    _FC(i)
    {
        this.ItemDataType = 30;
        this.ItemType = 35;
        this.MainTypeId = 1;
        this.PreviewType = 46;
        this.Name = i.Name;
        this.TypeDescription = i.TypeDescription;
        this.BgDescription = i.BgDescription;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.IconSmall;
        this.ItemAccess = i.ItemAccess;
        this.Parameters.clear();
        this.SortIndex = i.SortIndex;
        this.RedDotDisableRule = i.RedDotDisableRule;
        this.ShowInBag = i.ShowInBag;
        this.ObtainedShowDescription = i.ObtainedShowDescription;
        this.ShowPreview = !0
    }
    E1g(i)
    {
        this.ItemDataType = 26;
        this.ItemType = 60019;
        this.MainTypeId = 1;
        this.Name = i.Name;
        this.Icon = i.Icon;
        this.IconMiddle = i.IconMiddle;
        this.IconSmall = i.Icon;
        this.Mesh = void 0;
        this.Parameters.clear();
        this.SortIndex = 0;
        this.ItemBuffType = 0;
        this.ShowInBag = !1
    }
    EUp(i)
    {
        this.ItemDataType = 31;
        this.ItemType = 37;
        this.MainTypeId = 1;
        this.Name = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i.RoleId)?.Name ?? ""
    }
    IUp(i)
    {
        this.ItemDataType = 32;
        this.ItemType = 36;
        this.MainTypeId = 1;
        this.Name = i.Name
    }
    Bxv(i)
    {
        this.ItemDataType = 34;
        this.ItemType = 43;
        this.MainTypeId = 1;
        this.Name = i.Name;
        this.Icon = i.Icon
    }
}
exports.ItemConfig = ItemConfig;
//# sourceMappingURL=ItemConfig.js.map
