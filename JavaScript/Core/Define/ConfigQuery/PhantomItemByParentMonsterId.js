"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configPhantomItemByParentMonsterId = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    PhantomItem_1 = require("../Config/PhantomItem"),
    DB = "db_phantom.db",
    FILE = "h.幻象.xlsx",
    TABLE = "PhantomItem",
    COMMAND = "select BinData from `PhantomItem` where ParentMonsterId=?",
    KEY_PREFIX = "PhantomItemByParentMonsterId",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomItemByParentMonsterId.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configPhantomItemByParentMonsterId.GetConfigList"),
    CONFIG_LIST_STAT_PREFIX = "configPhantomItemByParentMonsterId.GetConfigList(";
exports.configPhantomItemByParentMonsterId = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o, t = !0) => {
        ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start();
        var n = Stats_1.Stat.CreateNoFlameGraph(CONFIG_LIST_STAT_PREFIX + `#${o})`),
            e = (n?.Start(), ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair));
        if (e) {
            if (t) {
                var i = KEY_PREFIX + `#${o})`;
                const m = ConfigCommon_1.ConfigCommon.GetConfig(i);
                if (m) return n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon
                    .AllConfigStatementStat.Stop(), m
            }
            if (e = ConfigCommon_1.ConfigCommon.BindInt(handleId, 1, o, ...logPair)) {
                const m = new Array;
                for (;;) {
                    if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair, ["ParentMonsterId",
                        o])) break;
                    var a = void 0;
                    if ([e, a] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair, [
                            "ParentMonsterId", o
                        ]), !e) return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(),
                        getConfigListStat?.Stop(), void ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                        .Stop();
                    a = PhantomItem_1.PhantomItem.getRootAsPhantomItem(new byte_buffer_1.ByteBuffer(
                        new Uint8Array(a.buffer)));
                    m.push(a)
                }
                return t && (i = KEY_PREFIX + `#${o})`, ConfigCommon_1.ConfigCommon.SaveConfig(i, m, m.length)),
                    ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), n?.Stop(), getConfigListStat
                    ?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), m
            }
            ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair)
        }
        n?.Stop(), getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=PhantomItemByParentMonsterId.js.map
