"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.configBabelTowerDeTermAll = void 0;
const byte_buffer_1 = require("../../../RunTimeLibs/FlatBuffers/byte-buffer"),
    Stats_1 = require("../../Common/Stats"),
    ConfigCommon_1 = require("../../Config/ConfigCommon"),
    BabelTowerDeTerm_1 = require("../Config/BabelTowerDeTerm"),
    DB = "db_babeltower.db",
    FILE = "b.巴别塔活动.xlsx",
    TABLE = "BabelTowerDeTerm",
    COMMAND = "select BinData from `BabelTowerDeTerm`",
    KEY_PREFIX = "BabelTowerDeTermAll",
    logPair = [
        ["数据库", DB],
        ["文件", FILE],
        ["表名", TABLE],
        ["语句", COMMAND]
    ];
let handleId = 0;
const initStat = Stats_1.Stat.CreateNoFlameGraph("configBabelTowerDeTermAll.Init"),
    getConfigListStat = Stats_1.Stat.CreateNoFlameGraph("configBabelTowerDeTermAll.GetConfigList");
exports.configBabelTowerDeTermAll = {
    Init: () => {
        initStat?.Start(), handleId = ConfigCommon_1.ConfigCommon.InitDataStatement(handleId, DB, COMMAND),
            initStat?.Stop()
    },
    GetConfigList: (o = !0) => {
        var e;
        if (ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Start(), getConfigListStat?.Start(), e =
            ConfigCommon_1.ConfigCommon.CheckStatement(handleId, ...logPair)) {
            if (o) {
                var n = KEY_PREFIX + ")";
                const i = ConfigCommon_1.ConfigCommon.GetConfig(n);
                if (i) return getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat
                    .Stop(), i
            }
            const i = new Array;
            for (;;) {
                if (1 !== ConfigCommon_1.ConfigCommon.Step(handleId, !1, ...logPair)) break;
                var t = void 0;
                if ([e, t] = ConfigCommon_1.ConfigCommon.GetValue(handleId, 0, ...logPair), !e)
                return ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                    void ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop();
                t = BabelTowerDeTerm_1.BabelTowerDeTerm.getRootAsBabelTowerDeTerm(new byte_buffer_1.ByteBuffer(
                    new Uint8Array(t.buffer)));
                i.push(t)
            }
            return o && (n = KEY_PREFIX + ")", ConfigCommon_1.ConfigCommon.SaveConfig(n, i, i.length)),
                ConfigCommon_1.ConfigCommon.Reset(handleId, ...logPair), getConfigListStat?.Stop(),
                ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop(), i
        }
        getConfigListStat?.Stop(), ConfigCommon_1.ConfigCommon.AllConfigStatementStat.Stop()
    }
};
//# sourceMappingURL=BabelTowerDeTermAll.js.map
