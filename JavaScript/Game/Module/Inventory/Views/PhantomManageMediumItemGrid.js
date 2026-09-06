"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.PhantomManageMediumItemGrid = void 0;
const ControllerHolder_1 = require("../../../Manager/ControllerHolder");
ModelManager_1 = require("../../../Manager/ModelManager");
LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
PhantomStackUtil_1 = require("../PhantomStackUtil");
RED_TICK_HEX = "bf5c5c";
TICK_COLOR_HEX = "663738";
RED_TICK_ALPHA = .9;
class PhantomManageMediumItemGrid extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{
    constructor()
    {
        super(...arguments);
        this.VJu = () =>
        {
            this.Data && PhantomManageMediumItemGrid.CallbackListenerFocus && PhantomManageMediumItemGrid.CallbackListenerFocus(this.Data)
        }
    }
    OnStart()
    {
        super.OnStart();
        this.GetItemGridExtendToggle().FocusListenerDelegate.Bind(this.VJu)
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.GetItemGridExtendToggle().FocusListenerDelegate.Unbind()
    }
    OnRefresh(e, t, r)
    {
        this.Data = e;
        this.MRu(e)
    }
    MRu(e)
    {
        var t = e.GetConfig();
        r = e.GetUniqueId();
        t = t.QualityId;
        a = ModelManager_1.ModelManager.InventoryModel;
        i = this.Oqu(e);
        o = this.Y3u(e);
        n = {
            Type: 4,
            Data: e,
            StarLevel: t,
            IsNewVisible: a.IsNewAttributeItem(r),
            IsLockVisible: e.GetIsLock(),
            IsDeprecate: e.GetIsDeprecated(),
            IsRedDotVisible: a.IsAttributeItemHasRedDot(r),
            IsGreenSelected: i
        };
        a = ModelManager_1.ModelManager.PhantomBattleModel.GetPhantomBattleData(r);
        d = a.GetCurrentSlotData();
        if (n.ItemConfigId = a.GetConfigId(!0); n.QualityId = t; n.Level = a.GetCost(); n.IsLevelTextUseChangeColor = !0; n.BottomText = "+" + a.GetPhantomLevel().toString(); n.IsOmitBottomText = !0; n.StackDisplayInfo = {
                StackCount: e.GetStackCount(),
                SelectedCount: 0,
                AlwaysShowSelected: !1,
                CanStack: PhantomStackUtil_1.PhantomStackUtil.CanStackWithSameSpec(a)
            }, 0 < d.length)
        {
            var s = d[0]?.SlotState ?? 0;
            m = d[1]?.SlotState ?? 0;
            l = d[2]?.SlotState ?? 0;
            switch (t)
            {
                case 3:
                    n.VisionSlotStateList = [s];
                    break;
                case 4:
                    n.VisionSlotStateList = [s, m];
                    break;
                case 5:
                    n.VisionSlotStateList = [s, m, l]
            }
        }!i && ControllerHolder_1.ControllerHolder.PhantomBattleController.CheckIsEquip(r) && (e = a.GetUniqueId(); d = ControllerHolder_1.ControllerHolder.PhantomBattleController.GetEquipRole(e); t = ModelManager_1.ModelManager.PhantomBattleModel.CheckPhantomIsMain(e); n.VisionRoleHeadInfo = {
            RoleConfigId: d,
            VisionUniqueId: e
        }; n.IsMainVisionVisible = t);
        n.VisionFetterGroupId = a.GetFetterGroupId();
        this.Apply(n);
        this.SetCheckTickPerformance(i, RED_TICK_HEX, RED_TICK_ALPHA, TICK_COLOR_HEX);
        this.SetSelected(o, !0)
    }
    RefreshByView(e)
    {
        this.MRu(e)
    }
    Y3u(e)
    {
        return !!PhantomManageMediumItemGrid.CallbackCheckTips && PhantomManageMediumItemGrid.CallbackCheckTips(e)
    }
    Oqu(e)
    {
        return !!PhantomManageMediumItemGrid.CallbackCheckSelect && PhantomManageMediumItemGrid.CallbackCheckSelect(e)
    }
    GetKey(e, t)
    {
        return e.GetUniqueId()
    }
}(exports.PhantomManageMediumItemGrid = PhantomManageMediumItemGrid).CallbackCheckSelect = void 0;
PhantomManageMediumItemGrid.CallbackCheckTips = void 0;
PhantomManageMediumItemGrid.CallbackListenerFocus = void 0;
//# sourceMappingURL=PhantomManageMediumItemGrid.js.map
