"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s)
{
    var o;
    h = arguments.length;
    r = h < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, i, s);
    else
        for (var a = t.length - 1; 0 <= a; a--)(o = t[a]) && (r = (h < 3 ? o(r) : 3 < h ? o(e, i, r) : o(e, i)) || r);
    return 3 < h && r && Object.defineProperty(e, i, r), r
};
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.TrapDefenseBdBuffItem = void 0;
const Macro_1 = require("../../../../Core/Preprocessor/Macro");
GlobalData_1 = require("../../../GlobalData");
LoopScrollMediumItemGrid_1 = require("../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class TrapDefenseBdBuffItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{
    constructor()
    {
        super(...arguments);
        this.BdBuffData = void 0;
        this.OnSelectBuffItemCallback = void 0;
        this.OnClickBuffItemCallback = void 0;
        this.CanExecuteChangeCallback = void 0;
        this.OnIsShowBdBuffLockStateCallback = void 0;
        this.OnIsNewTagStateCallback = void 0;
        this.OnGetBdBuffConfig = void 0;
        this.o1c = !1;
        this.r5d = () =>
        {
            this.o1c && (this.o1c = !1; this.UpdateBuffInfo())
        }
    }
    EditorShowActorLabel()
    {
        GlobalData_1.GlobalData.IsPlayInEditor && this.BdBuffData && this.RootItem?.GetOwner()?.SetActorLabel(this.BdBuffData.GetShowActorLabelStr())
    }
    OnStart()
    {
        this.SetUseFixedAsync(!0);
        this.AllComponentLoadedCallback = this.r5d
    }
    OnRefresh(t)
    {
        this.BdBuffData = t;
        this.EditorShowActorLabel();
        this.UpdateBuffInfo()
    }
    UpdateBuffInfo()
    {
        var t, e, i, s;
        this.IsAnyComponentLoading ? this.o1c = !0 : (t = this.BdBuffData; s = !!this.OnIsShowBdBuffLockStateCallback?.(t); e = this.OnGetBdBuffConfig?.(t) ?? t.BdBuffConfig; i = s ? "TrapDefense_BdBuff_LockShowName" : e.Name; s = {
            Type: 4,
            IconPath: e.Icon,
            QualityId: t.Config.Quality,
            IsLockVisible: s,
            IsDisable: s,
            BottomTextId: i,
            IsUpGrade: t.IsStrengthen(e),
            IsNewVisible: this.OnIsNewTagStateCallback?.(t),
            SubIconPath: e.SubIcon,
            Data: t
        }; this.Apply(s))
    }
    OnSelected()
    {
        this.SetSelected(!0);
        this.OnSelectBuffItemCallback?.(this.BdBuffData, this)
    }
    OnDeselected()
    {
        this.SetSelected(!1)
    }
    OnBeforeDestroy()
    {}
    OnExtendToggleStateChanged(t)
    {
        1 === t ? this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex; this.DisplayIndex, !1) : this.IsSelected && this.SetSelected(!0)
    }
    OnCanExecuteChange()
    {
        return this.CanExecuteChangeCallback?.(this.BdBuffData) ?? !0
    }
    OnExtendToggleClicked()
    {
        this.OnClickBuffItemCallback?.(this.BdBuffData)
    }
}
__decorate([Macro_1.MethodPruner], TrapDefenseBdBuffItem.prototype, "EditorShowActorLabel", null);
exports.TrapDefenseBdBuffItem = TrapDefenseBdBuffItem;
//# sourceMappingURL=TrapDefenseBdBuffItem.js.map
