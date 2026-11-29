"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SlotPresenter3D = exports.SlotPresenter2D = exports.SlotPresenterBase = void 0;
const FormationViewDragController_1 = require("../../Controller/FormationViewDragController");
FormationRoleDragAvatarItem_1 = require("./FormationRoleDragAvatarItem");
FormationRoleDragItem_1 = require("./FormationRoleDragItem");
FormationRoleItem_1 = require("./FormationRoleItem");
FormationRoleSlot_1 = require("./FormationRoleSlot");
class SlotPresenterBase
{
    constructor()
    {
        this.Items = [];
        this.DragData = void 0
    }
    async InitializeDragRoleItemAsync(t, e)
    {
        var t = t.GetItem(t.DragRoleItemKey).GetOwner();
        r = this.CreateDragRoleItem();
        await r.CreateByActorAsync(t);
        e.DragRoleItem = r
    }
    Add(t)
    {
        this.Items.push(t)
    }
    GetByPosition(t)
    {
        if (!(t <= 0 || t > this.Items.length)) return this.Items[t - 1]
    }
    Refresh(t, e)
    {
        this.GetByPosition(t)?.Refresh(e)
    }
    Reset(t)
    {
        this.GetByPosition(t)?.ResetRole()
    }
    ResetAll()
    {
        for (const t of this.Items) t.ResetRole()
    }
    async CreateAllAsync(t)
    {
        var e = [];
        let r = 1;
        for (const a of t.SlotKeys)
        {
            var o = t.GetItem(a);
            i = this.CreateSlotView(r, t.Provider);
            this.BindDragHandlers(i), i.BindOnSelectRole(t.OnAddRole), e.push(i.CreateThenShowByActorAsync(o.GetOwner()));
            this.Add(i), r++
        }
        await Promise.all(e);
        var s = new FormationViewDragController_1.FormationDragData;
        s.DraggableSlots = this.Items, await this.InitializeDragRoleItemAsync(t, s);
        s.ExchangeRoleCallBack = t.ExchangeCallback;
        this.DragData = s, FormationViewDragController_1.FormationViewDragController.InitDragData(s)
    }
    ActivateDragData()
    {
        this.DragData && FormationViewDragController_1.FormationViewDragController.InitDragData(this.DragData)
    }
    BindDragHandlers(t)
    {
        t.OnPointDown = FormationViewDragController_1.FormationViewDragController.OnFormationRoleViewPointDown;
        t.OnGamePadDown = FormationViewDragController_1.FormationViewDragController.OnFormationRoleViewGamePadDown;
        t.CanStartDrag = FormationViewDragController_1.FormationViewDragController.CanFormationRoleViewStartDrag;
        t.OnDragStart = FormationViewDragController_1.FormationViewDragController.OnFormationRoleViewStartDrag;
        t.OnDragMove = FormationViewDragController_1.FormationViewDragController.OnFormationRoleViewMoveDrag;
        t.OnDragEnd = FormationViewDragController_1.FormationViewDragController.OnFormationRoleViewEndDrag
    }
    DestroyAll()
    {
        for (const t of this.Items) this.DestroyItem(t);
        this.Items.length = 0;
        this.DragData && (FormationViewDragController_1.FormationViewDragController.ClearDragData(this.DragData); this.DragData = void 0)
    }
    OnTick(t)
    {
        for (const e of this.Items) e.OnTick(t)
    }
    OnHandleLoadScene()
    {}
    OnHandleReleaseScene()
    {}
}
class SlotPresenter2D extends(exports.SlotPresenterBase = SlotPresenterBase)
{
    get RoleSlots()
    {
        return this.Items
    }
    CreateSlotView(t, e)
    {
        return new FormationRoleSlot_1.FormationRoleSlot(t, e)
    }
    CreateDragRoleItem()
    {
        return new FormationRoleDragItem_1.FormationRoleDragItem
    }
    DestroyItem(t)
    {
        t.Reset()
    }
}
exports.SlotPresenter2D = SlotPresenter2D;
class SlotPresenter3D extends SlotPresenterBase
{
    constructor()
    {
        super(...arguments);
        this.siE = void 0;
        this.aiE = void 0
    }
    get RoleItems()
    {
        return this.Items
    }
    CreateSlotView(t, e)
    {
        return new FormationRoleItem_1.FormationRoleItem(t, e)
    }
    CreateDragRoleItem()
    {
        return new FormationRoleDragAvatarItem_1.FormationRoleDragAvatarItem
    }
    async InitializeDragRoleItemAsync(t, e)
    {
        const r = t.GetItem(t.DragRoleItemKey);
        e.PrepareDragVisuals = async () => this.hiE(e, r)
    }
    async hiE(t, e)
    {
        if (!t.DragRoleItem && this.DragData === t && e.IsValid())
        {
            this.aiE || (this.aiE = this.liE(t, e));
            t = this.aiE;
            try
            {
                await t
            }
            finally
            {
                this.aiE === t && (this.aiE = void 0)
            }
        }
    }
    async liE(t, e)
    {
        var r = this.CreateDragRoleItem();
        this.siE = r, await Promise.all([...this.Items.map(async t => t.CreateDragAvatarItemAsync()), r.CreateByPathAsync(FormationRoleDragAvatarItem_1.FORMATION_ROLE_DRAG_AVATAR_PREFAB_PATH, e)]);
        this.DragData !== t || r.IsDestroyOrDestroying || r.IsPendingDestroy ? this._iE(r) : (r.SetExchangeState(!1); r.SetBgVisible(!1); r.SetUiActive(!1); t.DragRoleItem = r)
    }
    _iE(t)
    {
        t.IsDestroyOrDestroying || t.Destroy();
        this.siE === t && (this.siE = void 0)
    }
    DestroyAll()
    {
        this.siE?.Destroy();
        this.siE = void 0;
        this.aiE = void 0, super.DestroyAll()
    }
    DestroyItem(t)
    {
        t.DestroyDragAvatarItem(), t.ResetRole()
    }
    OnHandleLoadScene()
    {
        for (const t of this.Items) t.OnHandleLoadScene()
    }
    OnHandleReleaseScene()
    {
        for (const t of this.Items) t.OnHandleReleaseScene()
    }
    async RefreshAndWaitModelLoaded(t, e)
    {
        return this.GetByPosition(t)?.RefreshAndWaitModelLoaded(e)
    }
}
exports.SlotPresenter3D = SlotPresenter3D;
//# sourceMappingURL=FormationSlotPresenter.js.map
