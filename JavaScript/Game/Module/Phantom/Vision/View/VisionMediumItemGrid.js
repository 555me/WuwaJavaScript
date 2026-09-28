"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VisionMediumItemGrid = void 0;
const ConfigManager_1 = require("../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../../Manager/ModelManager");
LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
PhantomStackUtil_1 = require("../../../Inventory/PhantomStackUtil");
class VisionMediumItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{
    constructor()
    {
        super(...arguments);
        this.$8i = void 0;
        this.NOe = 0;
        this.Source = 0;
        this.RoleId = 0;
        this.Nji = void 0;
        this.Oji = void 0;
        this.kji = void 0;
        this.Fji = void 0;
        this.Vji = () =>
        {
            this.kji?.(this; this.$8i)
        };
        this.Hji = () =>
        {
            this.Fji?.(this; this.$8i)
        };
        this.RFe = () =>
        {
            this.Nji?.(this.$8i; this.NOe)
        }
    }
    OnStart()
    {
        this.BindOnExtendToggleStateChanged(this.RFe);
        this.BindOnExtendTogglePress(this.Vji);
        this.BindOnExtendToggleRelease(this.Hji)
    }
    SetOnPointDownCallBack(e)
    {
        this.kji = e
    }
    SetOnPointUpCallBack(e)
    {
        this.Fji = e
    }
    SetClickToggleEvent(e)
    {
        this.Nji = e
    }
    OnSelected(e)
    {
        1 !== this.GetItemGridExtendToggle().ToggleState && this.SetSelected(!0, !1);
        this.SetNewVisible(!1);
        this.SetRedDotVisible(ModelManager_1.ModelManager.PhantomBattleModel.GetMonsterSkinListHasNew(this.$8i.GetConfigId())), ModelManager_1.ModelManager.InventoryModel.RemoveNewAttributeItem(this.$8i.GetUniqueId()), ModelManager_1.ModelManager.InventoryModel.SaveNewAttributeItemUniqueIdList()
    }
    OnDeselected(e)
    {
        0 !== this.GetItemGridExtendToggle().ToggleState && this.SetSelected(!1, !0)
    }
    SetOnRefreshEvent(e)
    {
        this.Oji = e
    }
    CheckSelectedState(e)
    {
        return e === this.$8i
    }
    OnRefresh(e, t, i)
    {
        this.$8i = e;
        this.NOe = i;
        var i = ModelManager_1.ModelManager.InventoryModel;
        s = e.GetUniqueId();
        o = i.IsNewAttributeItem(s);
        i = i.GetPhantomItemData(s);
        r = e.GetCurrentSlotData();
        a = e.GetQuality();
        n = !o && ModelManager_1.ModelManager.PhantomBattleModel.GetMonsterSkinListHasNew(e.GetConfigId());
        h = this.xvC(e);
        l = {
            Type: 3,
            Data: e,
            ItemConfigId: e.GetConfigId(!0),
            BottomText: "+" + e.GetPhantomLevel().toString(),
            StarLevel: a,
            QualityId: a,
            IsLockVisible: i.GetIsLock(),
            IsDeprecate: i.GetIsDeprecated(),
            IsRedDotVisible: n,
            IsNewVisible: o,
            Level: e.GetCost(),
            IsLevelTextUseChangeColor: !0,
            FetterGroupId: e.GetFetterGroupId(),
            WarningPanelInfo: h,
            StackDisplayInfo:
            {
                StackCount: i.GetStackCount(),
                SelectedCount: 0,
                AlwaysShowSelected: !1,
                CanStack: PhantomStackUtil_1.PhantomStackUtil.CanStackWithSameSpec(e)
            }
        };
        if (0 < r.length)
        {
            var d = r[0]?.SlotState ?? 1;
            c = r[1]?.SlotState ?? 1;
            M = r[2]?.SlotState ?? 1;
            switch (a)
            {
                case 3:
                    l.VisionSlotStateList = [d];
                    break;
                case 4:
                    l.VisionSlotStateList = [d, c];
                    break;
                case 5:
                    l.VisionSlotStateList = [d, c, M]
            }
        }
        ControllerHolder_1.ControllerHolder.PhantomBattleController.CheckIsEquip(s) && (n = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetEquipRole(s); o = ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsMain(s); l.VisionRoleHeadInfo = {
            RoleConfigId: n,
            VisionUniqueId: s
        }; l.IsMainVisionVisible = o);
        this.Apply(l), 0 !== this.GetItemGridExtendToggle().ToggleState && this.SetSelected(!1, !0);
        this.Oji?.(this)
    }
    xvC(e)
    {
        if (1 === this.Source)
        {
            var e = e.GetIncrId();
            t = ModelManager_1.ModelManager.WheelTowerModel.SelectedEnergyInfo;
            if (!t.GetPhantomCanUse(e; this.RoleId)) return t = t.GetPhantomOccupyRoleId(e; this.RoleId);
            e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(t),
            {
                TipText: ConfigManager_1.ConfigManager.TextConfig.GetMultiText("WheelTower_Occupy_Tip"),
                IconPath: e.Card
            }
        }
    }
}
exports.VisionMediumItemGrid = VisionMediumItemGrid;
//# sourceMappingURL=VisionMediumItemGrid.js.map
