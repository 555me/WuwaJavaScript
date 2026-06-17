"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseMonsterItem = void 0;
const Macro_1 = require("../../../../../Core/Preprocessor/Macro");
GlobalData_1 = require("../../../../GlobalData");
ModelManager_1 = require("../../../../Manager/ModelManager");
LoopScrollMediumItemGrid_1 = require("../../../Common/MediumItemGrid/LoopScrollMediumItemGrid");
class TrapDefenseMonsterItem extends LoopScrollMediumItemGrid_1.LoopScrollMediumItemGrid
{

    constructor(e = !1)
    {

        super();
        this.IsWave = e;
        this.BdBuffData = void 0;
        this.OnSelectMonsterItemCallback = void 0;
        this.OnClickMonsterItemCallback = void 0;
        this.CanExecuteChangeCallback = void 0;
        this.OnShowNumCallback = void 0;
        this.r5d = () =>
        {

            this.BdBuffData !== this.Data && this.UpdateBuffInfo()
        }
    }
    OnStart()
    {

        this.AllComponentLoadedCallback = this.r5d
    }
    OnRefresh(e)
    {

        this.BdBuffData = e;
        this.UpdateBuffInfo()
    }
    UpdateBuffInfo()
    {

        var e, t;
        this.IsAnyComponentLoading || (e = this.BdBuffData; t = this.OnShowNumCallback?.(e); t = {

            Type: 4,
            IconPath: e.IconPath,
            QualityIcon: e.GetQualityPathGrid(),
            TagPathList: e.GetGridTagPathList(),
            RightTopValue: t,
            Data: e
        }; this.Apply(t))
    }
    CheckWaveUpdate(e)
    {

        this.IsWave && (e = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelMonster.IsSameWaveAndMonster(e; this.BdBuffData); this.IsSelected && !e && this.ScrollViewDelegate?.ClearSelectInfo(); this.SetSelected(e))
    }
    OnSelected()
    {

        this.SetSelected(!0);
        this.OnSelectMonsterItemCallback?.(this.BdBuffData)
    }
    OnDeselected()
    {

        this.SetSelected(!1)
    }
    OnBeforeDestroy()
    {}
    OnExtendToggleStateChanged(e)
    {

        1 === e ? this.ScrollViewDelegate?.SelectGridProxy(this.GridIndex; this.DisplayIndex, !1) : this.IsSelected && this.SetSelected(!0)
    }
    OnCanExecuteChange()
    {

        return this.CanExecuteChangeCallback?.(this.BdBuffData) ?? !0
    }
    OnExtendToggleClicked()
    {

        this.OnClickMonsterItemCallback?.(this.BdBuffData)
    }
}
exports.TrapDefenseMonsterItem = TrapDefenseMonsterItem;
//# sourceMappingURL=TrapDefenseMonsterItem.js.map
