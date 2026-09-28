"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.BuildResult = exports.DangoBrawlRoleData = exports.DangoBrawlOccupationWeaponItemData = exports.DangoBrawlRewardTabData = exports.DangoBrawlHandBookItemData = exports.DangBrawlHandBookTitleData = exports.DangoBrawlBattleBuffDetailItemData = exports.DangoBrawlBattleBuffItemData = exports.DangoBrawlBuffDetailViewOpenData = exports.DangoBrawlBuffSideDetailData = exports.DangoBrawlHandBookViewOpenData = exports.DangoBrawlHandBookFilterOpenData = exports.EDangoBrawlHandBookTab = exports.DangoBrawlCombineViewListItemData = exports.DangoBrawlCombineViewTitleData = exports.DangoBrawlCombineViewGridData = exports.DangoBrawlCombineViewOpenData = exports.DangoBrawlRoleUnlockViewOpenData = exports.DangoBrawlLevelDetailViewOpenData = exports.DangoBrawlLevelViewOpenData = exports.DangoBrawlRoleViewOpenData = exports.DangoBrawlItemTipsDescData = exports.DangoBrawlItemTipsAttrData = exports.DangoBrawlItemTipsData = exports.DangoBrawlSelection = exports.DragPayloadFollower = exports.ItemSucAnchor = exports.OpSnapshot = exports.OpSnapshotItem = exports.DangoBrawlDropZone = exports.DragTargetShop = exports.DragTargetBench = exports.DragTargetBag = exports.DragTarget = exports.DangoBrawlCombineLineCluster = exports.DangoBrawlCombineRowData = exports.CombineItem = exports.DangoBrawlGridSize = exports.PanelPos = void 0;
const DangoBrawlDefine_1 = require("./DangoBrawlDefine");
class PanelPos
{
    constructor(t, s)
    {
        this.ColIndex = 0;
        this.RowIndex = 0;
        this.RowIndex = t;
        this.ColIndex = s
    }
    Equals(t)
    {
        return t instanceof PanelPos && this.RowIndex === t.RowIndex && this.ColIndex === t.ColIndex
    }
    GetHashCode()
    {
        return this.RowIndex << 16 ^ this.ColIndex
    }
    static op_Equality(t, s)
    {
        return t.Equals(s)
    }
    static op_Inequality(t, s)
    {
        return !t.Equals(s)
    }
}
exports.PanelPos = PanelPos;
class DangoBrawlGridSize
{
    constructor()
    {
        this.Width = 0;
        this.Height = 0
    }
}
exports.DangoBrawlGridSize = DangoBrawlGridSize;
class CombineItem
{
    constructor()
    {
        this.Uid = 0;
        this.Source = void 0
    }
}
exports.CombineItem = CombineItem;
class DangoBrawlCombineRowData
{
    constructor()
    {
        this.SourceItems = [];
        this.ResultItemId = 0;
        this.ComposeId = 0;
        this.CanCombine = !1;
        this.IsLock = !1;
        this.SortTier = 0;
        this.ResultQuality = 0
    }
}
exports.DangoBrawlCombineRowData = DangoBrawlCombineRowData;
class DangoBrawlCombineLineCluster
{
    constructor()
    {
        this.Row = void 0;
        this.MainUid = 0;
        this.MemberUids = [];
        this.Edges = [];
        this.UidToLgui = new Map
    }
}
exports.DangoBrawlCombineLineCluster = DangoBrawlCombineLineCluster;
class DragTarget
{
    constructor()
    {
        this.Kind = void 0;
        this.Bag = void 0;
        this.Bench = void 0;
        this.Shop = void 0
    }
}
exports.DragTarget = DragTarget;
class DragTargetBag
{
    constructor()
    {
        this.LeftTopPos = void 0;
        this.Rotate = void 0
    }
}
exports.DragTargetBag = DragTargetBag;
class DragTargetBench
{
    constructor()
    {
        this.LguiPos = void 0;
        this.Rotate = void 0
    }
}
exports.DragTargetBench = DragTargetBench;
class DragTargetShop
{}
exports.DragTargetShop = DragTargetShop;
class DangoBrawlDropZone
{
    constructor()
    {
        this.Kind = void 0;
        this.HitItem = void 0;
        this.BagExtra = void 0;
        this.BenchExtra = void 0;
        this.Shop = void 0
    }
}
exports.DangoBrawlDropZone = DangoBrawlDropZone;
class OpSnapshotItem
{
    constructor()
    {
        this.Item = void 0;
        this.RestoreTo = DangoBrawlDefine_1.ERestoreZone.Bag;
        this.Pos = void 0;
        this.Rot = void 0;
        this.BenchDropPos = void 0
    }
}
exports.OpSnapshotItem = OpSnapshotItem;
class OpSnapshot
{
    constructor()
    {
        this.Items = []
    }
}
exports.OpSnapshot = OpSnapshot;
class ItemSucAnchor
{
    constructor()
    {
        this.SourceKind = void 0;
        this.BagPos = void 0;
        this.BenchPos = void 0;
        this.ShopSlotUid = void 0
    }
}
exports.ItemSucAnchor = ItemSucAnchor;
class DragPayloadFollower
{
    constructor()
    {
        this.View = void 0;
        this.OffsetToPrimary = void 0
    }
}
exports.DragPayloadFollower = DragPayloadFollower;
class DangoBrawlSelection
{
    constructor()
    {
        this.Source = void 0;
        this.Id = 0
    }
}
exports.DangoBrawlSelection = DangoBrawlSelection;
class DangoBrawlItemTipsData
{
    constructor()
    {
        this.ItemId = 0;
        this.From = void 0;
        this.ItemUid = void 0;
        this.GridSize = void 0;
        this.GridItem = void 0;
        this.ChangeY = void 0;
        this.FixedLocation = void 0;
        this.ShowCombine = void 0;
        this.ShowSell = void 0;
        this.Damage = void 0;
        this.Cd = void 0;
        this.Cost = void 0;
        this.OperationMode = void 0;
        this.ItemLeftTopPos = void 0
    }
}
exports.DangoBrawlItemTipsData = DangoBrawlItemTipsData;
class DangoBrawlItemTipsAttrData
{
    constructor()
    {
        this.AttrIcon = "";
        this.AttrName = "";
        this.AttrValue = ""
    }
}
exports.DangoBrawlItemTipsAttrData = DangoBrawlItemTipsAttrData;
class DangoBrawlItemTipsDescData
{
    constructor()
    {
        this.Desc = "";
        this.DescParams = []
    }
}
exports.DangoBrawlItemTipsDescData = DangoBrawlItemTipsDescData;
class DangoBrawlRoleViewOpenData
{
    constructor()
    {
        this.LevelId = void 0;
        this.RoleId = void 0;
        this.IfReturnToLevelView = !1
    }
}
exports.DangoBrawlRoleViewOpenData = DangoBrawlRoleViewOpenData;
class DangoBrawlLevelViewOpenData
{
    constructor()
    {
        this.LevelId = void 0;
        this.IsNormalMode = void 0;
        this.IfReturnToMainView = !1
    }
}
exports.DangoBrawlLevelViewOpenData = DangoBrawlLevelViewOpenData;
class DangoBrawlLevelDetailViewOpenData
{
    constructor()
    {
        this.LevelId = 0;
        this.RetryCount = 0;
        this.OnCloseCallback = void 0
    }
}
exports.DangoBrawlLevelDetailViewOpenData = DangoBrawlLevelDetailViewOpenData;
class DangoBrawlRoleUnlockViewOpenData
{
    constructor()
    {
        this.RoleId = 0;
        this.OnCloseCallback = void 0
    }
}
exports.DangoBrawlRoleUnlockViewOpenData = DangoBrawlRoleUnlockViewOpenData;
class DangoBrawlCombineViewOpenData
{
    constructor()
    {
        this.FocusConfigId = 0;
        this.AllowCombine = !1;
        this.FocusUid = 0;
        this.UseActData = !1;
        this.ShowIntoSelf = !1;
        this.ShowSelfIntoOther = !1;
        this.UseIntoSelfTitleQuick = !1
    }
}
exports.DangoBrawlCombineViewOpenData = DangoBrawlCombineViewOpenData;
class DangoBrawlCombineViewGridData
{
    constructor()
    {
        this.ItemUid = 0;
        this.ItemId = 0;
        this.IsExist = !1;
        this.IsShop = void 0
    }
}
exports.DangoBrawlCombineViewGridData = DangoBrawlCombineViewGridData;
class DangoBrawlCombineViewTitleData
{
    constructor()
    {
        this.Title = "";
        this.RowDataList = [];
        this.LoopLimitNum = 0;
        this.LoopMaxHeight = 0;
        this.LoopItemInterval = 0
    }
}
exports.DangoBrawlCombineViewTitleData = DangoBrawlCombineViewTitleData;
class DangoBrawlCombineViewListItemData
{
    constructor()
    {
        this.RowData = void 0;
        this.AllowCombine = !1
    }
}
var EDangoBrawlHandBookTab;
exports.DangoBrawlCombineViewListItemData = DangoBrawlCombineViewListItemData,
    function (t)
    {
        t[t.Item = 0] = "Item";
        t[t.Occupation = 1] = "Occupation"
    }(EDangoBrawlHandBookTab = exports.EDangoBrawlHandBookTab || (exports.EDangoBrawlHandBookTab = {}));
class DangoBrawlHandBookFilterOpenData
{
    constructor()
    {
        this.SelectedOccupationIds = [];
        this.OnConfirm = void 0
    }
}
exports.DangoBrawlHandBookFilterOpenData = DangoBrawlHandBookFilterOpenData;
class DangoBrawlHandBookViewOpenData
{
    constructor()
    {
        this.Tab = void 0;
        this.SelectedOccupationId = void 0
    }
}
exports.DangoBrawlHandBookViewOpenData = DangoBrawlHandBookViewOpenData;
class DangoBrawlBuffSideDetailData
{
    constructor()
    {
        this.RoleNameKey = "";
        this.RoleIcon = "";
        this.BuffDetailDataList = void 0
    }
}
exports.DangoBrawlBuffSideDetailData = DangoBrawlBuffSideDetailData;
class DangoBrawlBuffDetailViewOpenData
{
    constructor()
    {
        this.InitialSide = void 0;
        this.JumpBuffType = void 0;
        this.SelectedConfigId = 0;
        this.SelfSide = void 0;
        this.OpponentSide = void 0
    }
}
exports.DangoBrawlBuffDetailViewOpenData = DangoBrawlBuffDetailViewOpenData;
class DangoBrawlBattleBuffItemData
{
    constructor()
    {
        this.ConfigId = 0;
        this.SortIndex = 0;
        this.FloorValue = 0;
        this.IsActivate = !1;
        this.Operation = void 0
    }
}
exports.DangoBrawlBattleBuffItemData = DangoBrawlBattleBuffItemData;
class DangoBrawlBattleBuffDetailItemData
{
    constructor()
    {
        this.BaseData = void 0;
        this.IsSelected = !1
    }
}
exports.DangoBrawlBattleBuffDetailItemData = DangoBrawlBattleBuffDetailItemData;
class DangBrawlHandBookTitleData
{
    constructor()
    {
        this.Title = "";
        this.Icon = ""
    }
}
exports.DangBrawlHandBookTitleData = DangBrawlHandBookTitleData;
class DangoBrawlHandBookItemData
{
    constructor()
    {
        this.ItemId = 0;
        this.OccupationId = 0;
        this.ItemName = "";
        this.ItemIcon = "";
        this.ItemQuality = 0;
        this.IsUnlocked = !1;
        this.IsNew = void 0
    }
}
exports.DangoBrawlHandBookItemData = DangoBrawlHandBookItemData;
class DangoBrawlRewardTabData
{
    constructor(t, s)
    {
        this.Id = 0;
        this.Name = "";
        this.CanReceive = !1;
        this.Id = t;
        this.Name = s
    }
}
exports.DangoBrawlRewardTabData = DangoBrawlRewardTabData;
class DangoBrawlOccupationWeaponItemData
{
    constructor()
    {
        this.WeaponId = 0;
        this.WeaponQuality = 0;
        this.PanelPos = void 0
    }
}
exports.DangoBrawlOccupationWeaponItemData = DangoBrawlOccupationWeaponItemData;
class DangoBrawlRoleData
{
    constructor()
    {
        this.RoleId = 0;
        this.SortIndex = 0;
        this.IsUnlocked = !1;
        this.IsRecommend = void 0;
        this.IsNew = void 0;
        this.IsShowShadow = void 0
    }
}
exports.DangoBrawlRoleData = DangoBrawlRoleData;
class BuildResult
{
    constructor(t, s)
    {
        this.Visual = t;
        this.PrimaryAbsBeforeReparent = s
    }
}
exports.BuildResult = BuildResult;
//# sourceMappingURL=DangoBrawlInterface.js.map
