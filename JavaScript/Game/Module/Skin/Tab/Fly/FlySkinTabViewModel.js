"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.FlySkinTabViewModel = void 0;
const UE = require("ue");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
SkinViewModelBase_1 = require("../../SkinViewModelBase");
FlySkinDefine_1 = require("./FlySkinDefine");
FlySkinGridData_1 = require("./FlySkinGridData");
class FlySkinTabViewModel extends SkinViewModelBase_1.ViewModelBase
{

    constructor()
    {

        super();
        this._Br = 0;
        this.z9m = 1;
        this.J9m = -1;
        this.Z9m = void 0;
        this.ejm = void 0;
        this.tjm = new Map;
        this.ijm = void 0;
        this.rjm = "";
        this.UiShowState = !0;
        this.IsApplyToAll = !1;
        this.DataMap.set(0, []);
        this.DataMap.set(1, void 0);
        this.DataMap.set(2, -1)
    }
    get RoleDataId()
    {

        return this._Br
    }
    get SelectedFlySkinType()
    {

        return this.z9m
    }
    get SelectedFlySkinId()
    {

        return this.J9m
    }
    get SelectedGridData()
    {

        return this.ejm
    }
    get GetWayDataList()
    {

        return this.ijm
    }
    get ModelCase()
    {

        return this.rjm
    }
    GetGridDataList()
    {

        return this.GetData(0)
    }
    SetSelectedTab(t, e)
    {

        this.SetData(1, t, e)
    }
    GetSelectedTab()
    {

        return this.GetData(1)
    }
    SetSelectedGridIndex(t, e)
    {

        this.SetData(2, t, e)
    }
    GetSelectedGridIndex()
    {

        return this.GetData(2)
    }
    Init(t)
    {

        this._Br = t.RoleId;
        this.J9m = t.FlySkinId ?? -1;
        t = t.FlySkinTab ?? 0;
        this.SetSelectedTab(t)
    }
    SelectTab(t)
    {

        this.z9m = FlySkinDefine_1.flySkinTabToType[t];
        this.rjm = FlySkinDefine_1.flySkinTypeToCase[this.z9m];
        this.SetSelectedGridIndex(-1, !0);
        this.UpdateGridData();
        this.SetSelectedTab(t)
    }
    UpdateGridData()
    {

        var e = this.GetGridDataList();
        t = (e.length = 0; this.tjm.clear(); this.z9m);
        i = (e.push(new FlySkinGridData_1.FlySkinGridData(0; this._Br, t)), ConfigManager_1.ConfigManager.SkinConfig.GetFlySkinConfigListByType(t));
        for (const r of i)
        {

            var s = new FlySkinGridData_1.FlySkinGridData(r.Id; this._Br, t, r);
            e.push(s)
        }
        e.sort((t, e) => void 0 === t.SkinConfig ? -1 : void 0 === e.SkinConfig ? 1 : t.GetIsLock() !== e.GetIsLock() ? t.GetIsLock() ? 1 : -1 : t.SkinConfig.SortIndex !== e.SkinConfig.SortIndex ? e.SkinConfig.SortIndex - t.SkinConfig.SortIndex : e.SkinId - t.SkinId);
        for (let t = 0; t < e.length; t++) this.tjm.set(e[t].SkinId, t);
        this.SetData(0, e)
    }
    GetGridIndexBySkinId(t)
    {

        return this.tjm?.get(t)
    }
    SelectGridByIndex(t)
    {

        this.ejm = this.GetGridDataList()[t];
        this.J9m = this.ejm.SkinId;
        this.Z9m = 0 < this.J9m ? ConfigManager_1.ConfigManager.SkinConfig.GetFlySkinConfig(this.J9m) : void 0;
        this.UpdateGetWayDataList();
        this.SetSelectedGridIndex(t)
    }
    UpdateGetWayDataList()
    {

        if (this.ijm = []; this.Z9m)
        {

            for (const e of this.Z9m.ItemAccess)
            {

                var t = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(e);
                t && (t = {

                    Id: e,
                    ConfigId: this.SelectedFlySkinId,
                    Type: t?.Type,
                    Text: t.Description,
                    SortIndex: t.SortIndex
                }; this.ijm.push(t))
            }
            this.ijm.sort((t, e) =>
            {

                var i = t.SortIndex;
                s = e.SortIndex;
                return i === s ? e.Id - t.Id : s - i
            })
        }
    }
    SetUiShowState(t)
    {

        this.UiShowState = t
    }
    SetIsApplyToAll(t)
    {

        this.IsApplyToAll = t
    }
    ResetSelectedTab()
    {

        this.SetSelectedTab(void 0);
        this.SetSelectedGridIndex(-1)
    }
    GetFlySkinTabCameraInputData(t)
    {

        var e = ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig("翱翔滑翔皮肤旋转查看");
        i = this.rjm;
        return {

            DragComponent: t,
            CameraSettingConfig: e,
            SourceLocation: UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(i), 1).D_K2_GetActorLocation()
        }
    }
}
exports.FlySkinTabViewModel = FlySkinTabViewModel;
//# sourceMappingURL=FlySkinTabViewModel.js.map
