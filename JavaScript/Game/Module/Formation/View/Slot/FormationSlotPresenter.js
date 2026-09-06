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
        this.FLg = void 0
    }
    Add(e)
    {
        this.Items.push(e)
    }
    GetByPosition(e)
    {
        if (!(e <= 0 || e > this.Items.length)) return this.Items[e - 1]
    }
    Refresh(e, t)
    {
        this.GetByPosition(e)?.Refresh(t)
    }
    Reset(e)
    {
        this.GetByPosition(e)?.ResetRole()
    }
    ResetAll()
    {
        for (const e of this.Items) e.ResetRole()
    }
    async CreateAllAsync(e)
    {
        var t = [];
        let r = 1;
        for (const s of e.SlotKeys)
        {
            var o = e.GetItem(s);
            a = this.CreateSlotView(r, e.Provider);
            this.BindDragHandlers(a), a.BindOnSelectRole(e.OnAddRole), t.push(a.CreateThenShowByActorAsync(o.GetOwner()));
            this.Add(a), r++
        }
        await Promise.all(t);
        var n = e.GetItem(e.DragRoleItemKey).GetOwner();
        i = this.CreateDragRoleItem();
        n = (await i.CreateByActorAsync(n), new FormationViewDragController_1.FormationDragData);
        n.DraggableSlots = this.Items;
        n.DragRoleItem = i;
        n.ExchangeRoleCallBack = e.ExchangeCallback;
        this.FLg = n, FormationViewDragController_1.FormationViewDragController.InitDragData(n)
    }
    ActivateDragData()
    {
        this.FLg && FormationViewDragController_1.FormationViewDragController.InitDragData(this.FLg)
    }
    BindDragHandlers(e)
    {
        e.OnPointDown = FormationViewDragController_1.FormationViewDragController.OnFormationRoleViewPointDown;
        e.OnGamePadDown = FormationViewDragController_1.FormationViewDragController.OnFormationRoleViewGamePadDown;
        e.OnDragStart = FormationViewDragController_1.FormationViewDragController.OnFormationRoleViewStartDrag;
        e.OnDragMove = FormationViewDragController_1.FormationViewDragController.OnFormationRoleViewMoveDrag;
        e.OnDragEnd = FormationViewDragController_1.FormationViewDragController.OnFormationRoleViewEndDrag
    }
    DestroyAll()
    {
        for (const e of this.Items) this.DestroyItem(e);
        this.Items.length = 0;
        this.FLg && (FormationViewDragController_1.FormationViewDragController.ClearDragData(this.FLg); this.FLg = void 0)
    }
    OnTick(e)
    {
        for (const t of this.Items) t.OnTick(e)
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
    CreateSlotView(e, t)
    {
        return new FormationRoleSlot_1.FormationRoleSlot(e, t)
    }
    CreateDragRoleItem()
    {
        return new FormationRoleDragItem_1.FormationRoleDragItem
    }
    DestroyItem(e)
    {
        e.Reset()
    }
}
exports.SlotPresenter2D = SlotPresenter2D;
class SlotPresenter3D extends SlotPresenterBase
{
    get RoleItems()
    {
        return this.Items
    }
    CreateSlotView(e, t)
    {
        return new FormationRoleItem_1.FormationRoleItem(e, t)
    }
    CreateDragRoleItem()
    {
        return new FormationRoleDragAvatarItem_1.FormationRoleDragAvatarItem
    }
    DestroyItem(e)
    {
        e.ResetRole()
    }
    OnHandleLoadScene()
    {
        for (const e of this.Items) e.OnHandleLoadScene()
    }
    OnHandleReleaseScene()
    {
        for (const e of this.Items) e.OnHandleReleaseScene()
    }
    async RefreshAndWaitModelLoaded(e, t)
    {
        return this.GetByPosition(e)?.RefreshAndWaitModelLoaded(t) ?? Promise.resolve()
    }
}
exports.SlotPresenter3D = SlotPresenter3D;
//# sourceMappingURL=FormationSlotPresenter.js.map
