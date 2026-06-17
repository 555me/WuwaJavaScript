"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PersonalHeadPhotoComponent = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    PersonalController_1 = require("../Controller/PersonalController"),
    PersonalRoleSmallItemGrid_1 = require("./PersonalRoleSmallItemGrid"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder");
class PersonalHeadPhotoComponent extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.xqe = void 0, this.PlayerHeadDataList = [], this.P7e = void 0, this
            .OnClickConfirm = () => {
                PersonalController_1.PersonalController.SendChangeHeadPhotoRequest(this.p3l.Id)
            }, this.Og = () => {
                this.PlayerHeadDataList = this.fwd(), this.xqe.RefreshByData(this.PlayerHeadDataList);
                for (let e = 0; e < this.PlayerHeadDataList.length; e++) this.xqe.GetScrollItemByIndex(e)
                    .RefreshEquipHeadIconItem();
                this.xqe.ScrollTo(this.xqe.GetItemByIndex(0)), this.aVi(this.PlayerHeadDataList[0])
            }, this.Y5i = () => {
                var e = new PersonalRoleSmallItemGrid_1.PersonalRoleSmallItemGrid;
                return e.BindToggleClickCallBack(this.sVi), e
            }, this.sVi = e => {
                this.aVi(e)
            }
    }
    get p3l() {
        var e = this.xqe.GetGenericLayout()
            .GetSelectedGridIndex();
        if (!(e < 0 || e >= this.PlayerHeadDataList.length)) return this.PlayerHeadDataList[e]
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UIText]
        ]
    }
    OnStart() {
        this.PlayerHeadDataList = ModelManager_1.ModelManager.PersonalModel.GetPlayerShowHeadDataList(), this
            .xqe = new GenericScrollViewNew_1.GenericScrollViewNew(this.GetScrollViewWithScrollbar(0), this
            .Y5i), this.AddEventListener()
    }
    async OnBeforeShowAsyncImplement() {
        this.PlayerHeadDataList = this.fwd(), 0 < this.PlayerHeadDataList.length && (await this.xqe
            .RefreshByDataAsync(this.PlayerHeadDataList), this.xqe.ScrollTo(this.xqe.GetItemByIndex(0)),
            this.aVi(this.PlayerHeadDataList[0]))
    }
    OnBeforeDestroy() {
        this.RemoveEventListener()
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnHeadIconChange, this.Og)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnHeadIconChange, this.Og)
    }
    SetRefreshConfirmBtn(e) {
        this.P7e = e
    }
    aVi(t) {
        var e = this.PlayerHeadDataList.findIndex(e => e === t),
            e = (this.xqe?.GetGenericLayout()
                ?.SelectGridProxy(e), ControllerHolder_1.ControllerHolder.UiNavigationNewController
                .SetNavigationFocusForView(this.xqe.GetItemByIndex(e), !0), ModelManager_1.ModelManager
                .PersonalModel.GetHeadPhotoId()),
            i = !t.Lock && e !== t.Id;
        this.P7e && this.P7e(i, e === t.Id);
        const r = this.GetTexture(1);
        r.SetUIActive(!1), this.SetTextureShowUntilLoaded(t.GetRoleHeadIconCircle(), r, () => {
                r.SetUIActive(!0)
            }), this.GetText(2)
            .ShowTextNew(t.GetName());
        i = this.GetText(3);
        i.SetUIActive(t.Lock), LguiUtil_1.LguiUtil.SetLocalTextNew(i, t.Config.Tips)
    }
    fwd() {
        var t = [...ModelManager_1.ModelManager.PersonalModel.GetPlayerShowHeadDataList()],
            i = t.findIndex(e => e.Id === ModelManager_1.ModelManager.PersonalModel.GetHeadPhotoId());
        if (!(i <= 0 || t.length <= i)) {
            var e = t[i];
            for (let e = i; 0 < e; e--) t[e] = t[e - 1];
            t[0] = e
        }
        return t
    }
}
exports.PersonalHeadPhotoComponent = PersonalHeadPhotoComponent;
//# sourceMappingURL=PersonalHeadPhotoComponent.js.map
