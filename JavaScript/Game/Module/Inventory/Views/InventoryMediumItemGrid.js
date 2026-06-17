"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.InventoryMediumItemGrid = void 0;
const MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ModelManager_1 = require("../../../Manager/ModelManager");
LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
RoleDevelopUtil_1 = require("../../RoleUi/RoleDevelop/RoleDevelopUtil");
RED_TICK_HEX = "bf5c5c";
TICK_COLOR_HEX = "663738";
RED_TICK_ALPHA = .9;
class InventoryMediumItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{

    constructor()
    {

        super(...arguments);
        this.rdi = void 0;
        this.ndi = void 0
    }
    OnStart()
    {

        this.SetUseFixedAsync(!0)
    }
    OnRefresh(e, t, i)
    {

        var o = (this.rdi = e).GetItemViewInfo();
        r = o.ItemDataType;
        l = o.QualityId;
        a = 1 === e.GetItemOperationType();
        n = {

            Type: 4,
            Data: e,
            ItemConfigId: e.GetConfigId(),
            StarLevel: l,
            IsNewVisible: o.IsNewItem,
            IsLockVisible: o.IsLock,
            IsDeprecate: o.IsDeprecate,
            CoolDown: this.GetRemainingCoolDownTime(),
            TotalCoolDown: this.GetTotalCoolDownTime(),
            IsRedDotVisible: o.HasRedDot,
            IsDisable: a && !e.IsItemCanDestroy(),
            IsCheckTick: o.IsSelectOn
        };
        switch (r)
        {

            case 0:
                this.N8p(n, e, o);
                break;
            case 2:
                this.V8p(n);
                break;
            case 3:
                this.H8p(n, l);
                break;
            default:
                n.BottomText = e.GetCount().toString()
        }
        this.Apply(n);
        this.SetCheckTickPerformance(o.IsSelectOn, RED_TICK_HEX, RED_TICK_ALPHA, TICK_COLOR_HEX);
        this.SetSelected(t)
    }
    N8p(t, i, o)
    {

        var e = this.rdi.GetItemDataBase();
        o = (o.SelectOnNum ? (r = MultiTextLang_1.configMultiTextLang.GetLocalTextNew("Text_ItemRecycleChosen_text"); r = StringUtils_1.StringUtils.Format(r, o.SelectOnNum.toString(); i.GetCount().toString()); t.BottomText = r) : t.BottomText = i.GetCount().toString(); t.IsTimeFlagVisible = e.IsLimitTimeItem(); t.BuffIconType = e.GetConfig().ItemBuffType; t.IsOmitBottomText = !1, ModelManager_1.ModelManager.RoleDevelopModel);
        if (o && 0 !== o.DevTargetRoleId)
        {

            var r = i.GetConfigId();
            i = ModelManager_1.ModelManager.InventoryModel;
            e = 2 === i.GetCurrentMainTypeId() && e.GetShowTypeList().includes(12);
            if ((i.IsResourceOrMaterialTab() || e) && o.IsDevelopRoleNeedItem(r))
            {

                i = o.DevTargetRoleId;
                let e = "";
                RoleDevelopUtil_1.RoleDevelopUtil.IsAnyProspectRole(i) ? e = o.GetRoleDevelopData(i).GetDevelopRoleData().GetRoleSmallIconPath() : ModelManager_1.ModelManager.RoleModel.GetRoleDataById(i) || (e = ConfigManager_1.ConfigManager.RoleConfig.GetRoleHeadIcon(i));
                t.RoleHeadInfo = {

                    RoleConfigId: i,
                    RoleIconPath: e
                }
            }
        }
    }
    V8p(e)
    {

        var t = this.rdi.GetItemDataBase().GetUniqueId();
        t = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(t);
        e.BottomTextId = "Text_LevelShow_Text";
        e.BottomTextParameter = [t.GetLevel()];
        e.Level = t.GetResonanceLevel();
        e.RoleHeadInfo = {

            RoleConfigId: t.GetRoleId()
        }
    }
    H8p(e, t)
    {

        var i, o;
        r = this.rdi.GetItemDataBase().GetUniqueId();
        l = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(r);
        a = l.GetCurrentSlotData();
        e.ItemConfigId = l.GetConfigId(!0);
        e.QualityId = t;
        e.Level = l.GetCost();
        e.IsLevelTextUseChangeColor = !0;
        e.BottomText = "+" + l.GetPhantomLevel().toString();
        e.IsOmitBottomText = !0, 0 < a.length && (i = a[0]?.SlotState; o = a[1]?.SlotState; a = a[2]?.SlotState; e.VisionSlotStateList = this.j8p(t, i ?? 0, o ?? 0, a ?? 0)), ControllerHolder_1.ControllerHolder.PhantomBattleController.CheckIsEquip(r) && (t = l.GetUniqueId(); i = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetEquipRole(t); o = ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsMain(t); e.VisionRoleHeadInfo = {

            RoleConfigId: i,
            VisionUniqueId: t
        }; e.IsMainVisionVisible = o);
        e.VisionFetterGroupId = l.GetFetterGroupId()
    }
    j8p(e, t, i, o)
    {

        switch (e)
        {

            case 3:
                return [t];
            case 4:
                return [t, i];
            case 5:
                return [t, i, o];
            default:
                return
        }
    }
    OnSelected(e)
    {

        this.SetSelected(!0)
    }
    OnDeselected(e)
    {

        this.SetSelected(!1)
    }
    GetRemainingCoolDownTime()
    {

        var e = this.rdi.GetConfigId();
        return ModelManager_1.ModelManager.BuffItemModel.GetBuffItemRemainCdTime(e)
    }
    GetTotalCoolDownTime()
    {

        var e = this.rdi.GetConfigId();
        return ModelManager_1.ModelManager.BuffItemModel.GetBuffItemTotalCdTime(e)
    }
    RefreshCoolDown()
    {

        var e = this.GetRemainingCoolDownTime();
        t = this.GetTotalCoolDownTime();
        this.SetCoolDown(e, t)
    }
    BindOnItemButtonClickedCallback(e)
    {

        this.ndi = e
    }
    OnExtendToggleStateChanged(e)
    {

        this.ndi && this.ndi(this.rdi)
    }
}
exports.InventoryMediumItemGrid = InventoryMediumItemGrid;
//# sourceMappingURL=InventoryMediumItemGrid.js.map
