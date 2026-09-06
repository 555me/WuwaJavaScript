"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.InventoryMediumItemGrid = void 0;
const MultiTextLang_1 = require("../../../../Core/Define/ConfigQuery/MultiTextLang");
StringUtils_1 = require("../../../../Core/Utils/StringUtils");
ConfigManager_1 = require("../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
RoleDevelopUtil_1 = require("../../RoleUi/RoleDevelop/RoleDevelopUtil");
PhantomStackUtil_1 = require("../PhantomStackUtil");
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
                this.yQp(n, e, o);
                break;
            case 2:
                this.SQp(n);
                break;
            case 3:
                this.MQp(n, l);
                break;
            default:
                n.BottomText = e.GetCount().toString()
        }
        this.Apply(n);
        this.SetCheckTickPerformance(o.IsSelectOn, RED_TICK_HEX, RED_TICK_ALPHA, TICK_COLOR_HEX);
        this.SetSelected(t)
    }
    yQp(t, i, o)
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
    SQp(e)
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
    MQp(e, t)
    {
        var i = this.rdi.GetItemDataBase();
        o = i.GetUniqueId();
        r = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(o);
        l = r.GetCurrentSlotData();
        a = (e.ItemConfigId = r.GetConfigId(!0); e.QualityId = t; e.Level = r.GetCost(); e.IsLevelTextUseChangeColor = !0; e.BottomText = "+" + r.GetPhantomLevel().toString(); e.IsOmitBottomText = !0; this.rdi.GetSelectOn() ? this.rdi.GetSelectNum() : 0);
        e.StackDisplayInfo = {
            StackCount: i.GetStackCount(),
            SelectedCount: a,
            AlwaysShowSelected: !1,
            CanStack: PhantomStackUtil_1.PhantomStackUtil.CanStackWithSameSpec(r)
        }, 0 < l.length && (i = l[0]?.SlotState; a = l[1]?.SlotState; l = l[2]?.SlotState; e.VisionSlotStateList = this.EQp(t, i ?? 0, a ?? 0, l ?? 0)), ControllerHolder_1.ControllerHolder.PhantomBattleController.CheckIsEquip(o) && (t = r.GetUniqueId(); i = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetEquipRole(t); a = ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsMain(t); e.VisionRoleHeadInfo = {
            RoleConfigId: i,
            VisionUniqueId: t
        }; e.IsMainVisionVisible = a);
        e.VisionFetterGroupId = r.GetFetterGroupId()
    }
    EQp(e, t, i, o)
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
