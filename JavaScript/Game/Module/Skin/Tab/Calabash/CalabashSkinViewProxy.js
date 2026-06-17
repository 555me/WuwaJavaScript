"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.CalabashSkinViewProxy = void 0;
const UE = require("ue");
FNameUtil_1 = require("../../../../../Core/Utils/FNameUtil");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../Manager/ModelManager");
SkinViewModelBase_1 = require("../../SkinViewModelBase");
CalabashSkinData_1 = require("./CalabashSkinData");
CalabashSkinDefine_1 = require("./CalabashSkinDefine");
class CalabashSkinViewProxy extends SkinViewModelBase_1.ViewModelBase
{

    constructor()
    {

        super();
        this.W9m = !1;
        this.Q9m = 0;
        this.K9m = CalabashSkinDefine_1.CALABASH_SKIN_DEFAULT_ID;
        this.X9m = CalabashSkinDefine_1.CALABASH_SKIN_DEFAULT_ID;
        this.G9m = void 0;
        this.NeedLoadModel = !1;
        this.CalabashGridItemCanExecuteChange = e =>
        {

            e = e.SkinId;
            return this.GetSelectedSkinId() !== e
        };
        this.DataMap.set(0, []);
        this.DataMap.set(1, CalabashSkinDefine_1.CALABASH_SKIN_DEFAULT_ID);
        this.DataMap.set(2, CalabashSkinDefine_1.CALABASH_SKIN_DEFAULT_ID)
    }
    get NeedStopRotate()
    {

        return this.W9m
    }
    get FailRequestCd()
    {

        return this.Q9m
    }
    Init(e)
    {

        this.X9m = e.CalabashSkinId ?? CalabashSkinDefine_1.CALABASH_SKIN_DEFAULT_ID;
        this.Q9m = ConfigManager_1.ConfigManager.SkinConfig.GetCalabashSkinFailRequestCd();
        this.W9m = ConfigManager_1.ConfigManager.SkinConfig.GetCalabashSkinNeedStopRotate();
        this.InitSkinDataList();
        this.InitGridSelected()
    }
    GetSkinDataList()
    {

        return this.GetData(0)
    }
    GetSkinDataByIndex(e)
    {

        return this.GetSkinDataList()[e]
    }
    GetSkinDataBySkinId(e)
    {

        e = this.GetDataIndexBySkinId(e);
        return this.GetSkinDataByIndex(e)
    }
    SetEquipSkinId(e, a)
    {

        this.K9m = this.GetEquipSkinId();
        this.SetData(1, e, a)
    }
    GetEquipSkinId()
    {

        return this.GetData(1)
    }
    SetSelectedSkinId(e, a)
    {

        this.SetData(2, e, a)
    }
    GetSelectedSkinId()
    {

        return this.GetData(2)
    }
    SetGetDragItemFunc(e)
    {

        this.G9m = e
    }
    get PrevEquipSkinId()
    {

        return this.K9m
    }
    GetDragItem()
    {

        return this.G9m?.()
    }
    GBd(e)
    {

        return new CalabashSkinData_1.CalabashSkinData(e)
    }
    GetDataIndexBySkinId(a)
    {

        var e = this.GetSkinDataList().findIndex(e => e.SkinId === a);
        return e < 0 ? 0 : e
    }
    GetCalabashSkinTabCameraInputData()
    {

        var e = ConfigManager_1.ConfigManager.UiRoleCameraConfig.GetRoleCameraConfig(CalabashSkinDefine_1.CALABASH_CONFIG_TAG);
        a = UE.KuroCollectActorComponent.GetActorWithTag(FNameUtil_1.FNameUtil.GetDynamicFName(CalabashSkinDefine_1.DEFAULT_CALABASH_SKIN_CASE), 1).D_K2_GetActorLocation();
        return {

            DragComponent: this.GetDragItem(),
            CameraSettingConfig: e,
            SourceLocation: a
        }
    }
    InitGridSelected()
    {

        this.X9m !== CalabashSkinDefine_1.CALABASH_SKIN_DEFAULT_ID ? this.SetSelectedSkinId(this.X9m) : this.SetSelectedSkinId(ModelManager_1.ModelManager.CalabashSkinModel.GetCurrentEquipSkinId());
        var e = ModelManager_1.ModelManager.CalabashSkinModel.GetCurrentEquipSkinId();
        this.K9m = e;
        this.SetEquipSkinId(e)
    }
    InitSkinDataList()
    {

        var e = ConfigManager_1.ConfigManager.SkinConfig.GetCalabashSkinConfigList();
        const a = this.GBd(CalabashSkinDefine_1.CALABASH_SKIN_DEFAULT_ID);
        var i = this.GetSkinDataList();
        i.push(a);
        for (const r of e)
        {

            var t = ConfigManager_1.ConfigManager.SkinConfig.GetCalabashSkinConfig(r.Id);
            if (t)
            {

                var n = ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(t.Id);
                if (!(n <= 0) || t.ShowWhenLocked)
                {

                    const a = this.GBd(r.Id);
                    i.push(a)
                }
            }
        }
        i.sort((e, a) =>
        {

            var i;
            return e.IsEmptyData !== a.IsEmptyData ? e.IsEmptyData ? -1 : 1 : (i = e.GetIsLock()) !== a.GetIsLock() ? i ? 1 : -1 : a.SortIndex - e.SortIndex
        })
    }
}
exports.CalabashSkinViewProxy = CalabashSkinViewProxy;
//# sourceMappingURL=CalabashSkinViewProxy.js.map
