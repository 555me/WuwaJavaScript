"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballItemSyncWeaponGridView = exports.PinballWeaponMultiTemplateGridData = void 0;
const ModelManager_1 = require("../../../../../../Manager/ModelManager");
UiAsyncTask_1 = require("../../../../../../Ui/Base/UiAsyncTask");
PinballItemView_1 = require("./PinballItemView");
class PinballWeaponMultiTemplateGridData
{

    constructor(e)
    {

        this.Data = e;
        this.oFe = e =>
        {

            this.Data.OnStateChangeDelegate(e)
        }
    }
    GetTemplateIndex()
    {

        return 1
    }
    CreateProxy()
    {

        var e = new PinballItemSyncWeaponGridView;
        return e.BindOnStateChangeCallback(this.oFe), e
    }
}
exports.PinballWeaponMultiTemplateGridData = PinballWeaponMultiTemplateGridData;
class PinballItemSyncWeaponGridView extends PinballItemView_1.PinballItemView
{

    constructor()
    {

        super(...arguments);
        this.GridIndex = 0;
        this.B9C = void 0
    }
    OnStart()
    {

        super.OnStart();
        this.GetItemToggle().bLockStateOnSelect = !0
    }
    Refresh(e)
    {

        var t = e.WeaponData;
        t = (this.B9C = e; this.RefreshToggleState(!0),
        {

            Type: 0,
            Id: t.Id,
            IncId: t.IncId,
            IsUnavailable: !e.CanEquip,
            RoleId: t.RoleId,
            IsLocked: t.GetIsLock(),
            IsRecommendedWeapon: e.CanEquip && this.eXp(t, e.RoleId)
        });
        this.SXC(t)
    }
    eXp(e, t)
    {

        return 0 === e.RoleId && (t = ModelManager_1.ModelManager.PinballModel.ActivityData.GetRoleWeaponMaxQuality(t); e.Quality === t)
    }
    SXC(e)
    {

        var t = new UiAsyncTask_1.UiAsyncTask("PinballItemSyncWeaponGridView.Apply", async () =>
        {

            await this.Apply(e)
        });
        this.RunAsyncTask(t)
    }
    RefreshToggleState(e)
    {

        var t;
        this.B9C && (t = this.B9C.IsSelected ? 1 : 0; this.GetItemToggle()?.SetToggleState(t, !1, !1, e))
    }
    GetWeaponItemToggleRootUiItem()
    {

        return this.GetItemToggle()?.RootUIComp
    }
    Clear()
    {}
}
exports.PinballItemSyncWeaponGridView = PinballItemSyncWeaponGridView;
//# sourceMappingURL=PinballItemSyncWeaponGridView.js.map
