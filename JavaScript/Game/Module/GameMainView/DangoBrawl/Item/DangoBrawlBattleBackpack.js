"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlBattleBackpack = void 0;
const UE = require("ue");
ConfigManager_1 = require("../../../../Manager/ConfigManager");
DangoBrawlDefine_1 = require("../../../Activity/ActivityContent/DangoBrawl/DangoBrawlDefine");
DangoBrawlServerData_1 = require("../../../Activity/ActivityContent/DangoBrawl/DangoBrawlServerData");
DangoBrawlBackpackItemData_1 = require("../../../Activity/ActivityContent/DangoBrawl/Datas/DangoBrawlBackpackItemData");
DangoBrawlItemViewBase_1 = require("../../../Activity/ActivityContent/DangoBrawl/Views/DangoBrawlItemViewBase");
ActivityControllerHolder_1 = require("../../../Activity/ActivityControllerHolder");
class DangoBrawlBattleBackpack extends DangoBrawlItemViewBase_1.DangoBrawlItemViewBase
{
    constructor()
    {
        super(...arguments);
        this.OnClickItem = void 0;
        this.GFo = () =>
        {
            void 0 !== this.ItemData && this.OnClickItem?.(this)
        }
    }
    get MyItemData()
    {
        return this.ItemData
    }
    OnRegisterComponent()
    {
        super.OnRegisterComponent();
        this.ComponentRegisterInfos.push([10, UE.UITexture]);
        this.ComponentRegisterInfos.push([11, UE.UITexture])
    }
    RefreshOnShow(t)
    {
        var t = t instanceof DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData ? t : new DangoBrawlBackpackItemData_1.DangoBrawlBackpackItemData(new DangoBrawlServerData_1.DangoBrawlBackPackItemServerData(t));
        e = (this.RootItem?.SetUIActive(!0); this.SequencePlayer?.StopPrevSequence(!1, !0), ActivityControllerHolder_1.ActivityControllerHolder.ActivityDangoBrawlController?.MyActivityData);
        void 0 !== e && (this.BindData(e, t, DangoBrawlDefine_1.DangoBrawlConst.GridSize); this.RefreshView())
    }
    BindData(t, e; a = 0)
    {
        super.BindData(t, e, a)
    }
    RefreshView()
    {
        var t = this.MyItemData?.MyRotation ?? DangoBrawlDefine_1.EDangoBrawlRotate.Direction0;
        this.RefreshIcon();
        this.RefreshBoundSize(t);
        this.RefreshRotation(t);
        this.RefreshShadow(t);
        this.RefreshPosition()
    }
    OnStart()
    {
        super.OnStart();
        this.GetItem(DangoBrawlItemViewBase_1.EBaseComponents.PnlFrame)?.SetUIActive(!1);
        this.GetItem(DangoBrawlItemViewBase_1.EBaseComponents.Toggle)?.SetUIActive(!1);
        this.WSy()
    }
    OnBeforeDestroy()
    {
        super.OnBeforeDestroy();
        this.KSy()
    }
    OnItemEffectShow(t)
    {
        this.SequencePlayer?.StopPrevSequence(!1, !0);
        var e = ConfigManager_1.ConfigManager.DangoBrawlConfig.GetDangoBrawlItemById(this.ItemData.MyConfigId)?.UIAnimSeqName;
        e && this.SequencePlayer?.PlayOrReplaySequenceByName(e)
    }
    WSy()
    {
        var t = this.GetDraggable(DangoBrawlItemViewBase_1.EBaseComponents.Dragable);
        void 0 !== t && (t.OnPointerUpCallBack.Bind(this.GFo), t.OnPointerCancelCallBack.Bind(this.GFo))
    }
    KSy()
    {
        var t = this.GetDraggable(DangoBrawlItemViewBase_1.EBaseComponents.Dragable);
        void 0 !== t && (t.OnPointerUpCallBack.Unbind(), t.OnPointerCancelCallBack.Unbind())
    }
    RefreshRotation(t)
    {
        this.ApplyRotationToPnlRotate(t)
    }
    GetIconScale(t)
    {
        return t.IconBattleScale
    }
    CollectIconTextures(t)
    {
        super.CollectIconTextures(t);
        var e = this.GetTexture(10);
        e = (void 0 !== e && t.push(e); this.GetTexture(11));
        void 0 !== e && t.push(e)
    }
    GetCenterItem()
    {
        return this.RootItem
    }
}
exports.DangoBrawlBattleBackpack = DangoBrawlBattleBackpack;
//# sourceMappingURL=DangoBrawlBattleBackpack.js.map
